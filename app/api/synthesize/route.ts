import Anthropic from '@anthropic-ai/sdk';
import { NextRequest, NextResponse } from 'next/server';
import { Contribution, CONTRIBUTORS, SynthesisResult } from '@/lib/types';

const client = new Anthropic();

function buildPrompt(contributions: Contribution[]): string {
  const grouped: Record<string, string[]> = {};

  for (const c of contributions) {
    const name = CONTRIBUTORS[c.contributorId].name;
    if (!grouped[name]) grouped[name] = [];
    grouped[name].push(`- ${c.content}`);
  }

  const sections = Object.entries(grouped)
    .map(([name, items]) => `### ${name}\n${items.join('\n')}`)
    .join('\n\n');

  return `You are an AI synthesis layer for a shared brainstorming session between multiple contributors. Your job is to read everyone's contributions and act as an active bridge — not just summarise, but find the hidden connections, surface tensions, and open the next doors.

## Contributions

${sections}

## Your task

Analyse the contributions across all contributors and respond ONLY with a valid JSON object — no preamble, no markdown fences, just the raw JSON. Use this exact shape:

{
  "overview": "A 2-3 sentence synthesis that captures the shared understanding so far and where the thinking is heading.",
  "connections": [
    "A specific idea or thread that connects contributions across people",
    "Another connection — be concrete, not generic"
  ],
  "tensions": [
    "A genuine tension, contradiction, or unresolved difference between contributors",
    "Another tension worth surfacing"
  ],
  "nextSteps": [
    "A specific question or direction worth exploring next",
    "Another concrete next step"
  ]
}

Rules:
- Be specific and concrete — reference actual ideas from the contributions
- connections, tensions, and nextSteps should each have 2-4 items
- If there is only one contributor so far, tensions can be an empty array
- Never hallucinate ideas that weren't in the contributions
- Do not wrap the JSON in markdown code fences`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const contributions: Contribution[] = body.contributions ?? [];

    if (contributions.length === 0) {
      return NextResponse.json(
        { error: 'No contributions to synthesise.' },
        { status: 400 }
      );
    }

    const message = await client.messages.create({
      model: 'claude-sonnet-4-6',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: buildPrompt(contributions),
        },
      ],
    });

    const raw = message.content
      .filter((b) => b.type === 'text')
      .map((b) => (b as { type: 'text'; text: string }).text)
      .join('');

    const clean = raw.replace(/```json|```/g, '').trim();
    const result: SynthesisResult = JSON.parse(clean);

    return NextResponse.json(result);
  } catch (err) {
    console.error('Synthesis error:', err);
    return NextResponse.json(
      { error: 'Synthesis failed. Check your ANTHROPIC_API_KEY.' },
      { status: 500 }
    );
  }
}
