# Shared Brain

A collaborative AI context layer that lets multiple people think together with AI — like Dumbledore's Pensieve, but for shared cognition.

## What it does

- Two contributors add notes, ideas, and thoughts to a shared canvas
- Each contribution is attributed and color-coded
- An AI (Claude) reads the full shared context and actively bridges both contributors' thinking
- The full brain state can be exported and shared as a structured snapshot

## Architecture

```
Contributors → Shared Context Store → Adapter Layer → Any AI Agent
```

Integrates with any AI via:
- **System prompt injection** (universal)
- **MCP server** (Claude native)
- **Function calling** (ChatGPT / Gemini)

## Getting started

```bash
cp .env.local.example .env.local
# Add your ANTHROPIC_API_KEY to .env.local

npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Anthropic SDK** (Claude)
- **Zustand** (state management)
