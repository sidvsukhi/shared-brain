'use client';

import { useBrainStore } from '@/lib/store';
import { CONTRIBUTORS } from '@/lib/types';

interface Props {
  onSynthesise: () => void;
  isSynthesizing: boolean;
}

export default function BrainCanvas({ onSynthesise, isSynthesizing }: Props) {
  const { contributions, removeContribution } = useBrainStore();
  const sorted = [...contributions].sort((a, b) => a.timestamp - b.timestamp);

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-gray-800">Shared canvas</h2>
        <span className="text-xs text-gray-400">
          {contributions.length} {contributions.length === 1 ? 'note' : 'notes'}
        </span>
      </div>

      {sorted.length === 0 ? (
        <p className="text-sm text-gray-400 text-center py-10">
          Add ideas from the panels above — they'll appear here combined.
        </p>
      ) : (
        <ul className="flex flex-col gap-2">
          {sorted.map((c) => {
            const contributor = CONTRIBUTORS[c.contributorId];
            return (
              <li key={c.id} className="flex items-start gap-2.5 group">
                <span
                  className={`shrink-0 text-xs font-medium px-2 py-0.5 rounded-full mt-0.5 ${contributor.color} ${contributor.textColor}`}
                >
                  {contributor.name}
                </span>
                <p className="text-sm text-gray-700 flex-1 leading-snug">{c.content}</p>
                <button
                  onClick={() => removeContribution(c.id)}
                  aria-label="Remove"
                  className="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-400 text-xs mt-0.5 transition-opacity"
                >
                  ✕
                </button>
              </li>
            );
          })}
        </ul>
      )}

      <button
        onClick={onSynthesise}
        disabled={contributions.length === 0 || isSynthesizing}
        className="w-full py-2.5 rounded-lg bg-violet-600 hover:bg-violet-700 text-white font-medium text-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        {isSynthesizing ? '⏳ Synthesising…' : '🔮 Synthesise with Claude'}
      </button>
    </div>
  );
}
