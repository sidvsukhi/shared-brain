'use client';

import { SynthesisResult } from '@/lib/types';

interface SectionProps {
  emoji: string;
  title: string;
  items: string[];
}

function Section({ emoji, title, items }: SectionProps) {
  if (!items || items.length === 0) return null;
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-gray-400">
        {emoji} {title}
      </h3>
      <ul className="flex flex-col gap-1.5">
        {items.map((item, i) => (
          <li key={i} className="flex gap-2 text-sm text-gray-700">
            <span className="text-gray-300 shrink-0 mt-0.5">—</span>
            <span className="leading-snug">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface Props {
  result: SynthesisResult | null;
}

export default function SynthesisPanel({ result }: Props) {
  if (!result) return null;

  return (
    <div className="rounded-xl border border-violet-200 bg-violet-50 p-5 flex flex-col gap-5">
      <h2 className="font-semibold text-violet-800">Claude's synthesis</h2>

      <p className="text-sm text-gray-700 leading-relaxed">{result.overview}</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-1">
        <Section emoji="🔗" title="Connections" items={result.connections} />
        <Section emoji="⚡" title="Tensions" items={result.tensions} />
        <Section emoji="→" title="Next steps" items={result.nextSteps} />
      </div>
    </div>
  );
}
