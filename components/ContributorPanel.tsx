'use client';

import { useState, KeyboardEvent } from 'react';
import { ContributorId, CONTRIBUTORS } from '@/lib/types';
import { useBrainStore } from '@/lib/store';

interface Props {
  contributorId: ContributorId;
}

export default function ContributorPanel({ contributorId }: Props) {
  const [input, setInput] = useState('');
  const { addContribution, contributions } = useBrainStore();
  const contributor = CONTRIBUTORS[contributorId];
  const mine = contributions.filter((c) => c.contributorId === contributorId);

  const handleAdd = () => {
    if (!input.trim()) return;
    addContribution(contributorId, input);
    setInput('');
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleAdd();
  };

  const buttonBg =
    contributorId === 'user1' ? 'bg-teal-600 hover:bg-teal-700' : 'bg-orange-500 hover:bg-orange-600';

  return (
    <div className={`rounded-xl border-2 ${contributor.borderColor} bg-white p-4 flex flex-col gap-3`}>
      <h2 className={`font-semibold text-base ${contributor.textColor}`}>
        {contributor.name}
      </h2>

      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Add an idea, question, or note… (⌘↵ to add)"
        rows={4}
        className="w-full rounded-lg border border-gray-200 p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-gray-300 placeholder:text-gray-400"
      />

      <button
        onClick={handleAdd}
        disabled={!input.trim()}
        className={`self-start px-4 py-2 rounded-lg text-sm font-medium text-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${buttonBg}`}
      >
        Add
      </button>

      {mine.length > 0 && (
        <div className="flex flex-col gap-1.5 mt-1">
          <p className="text-xs text-gray-400 uppercase tracking-wide">Your notes</p>
          {mine.map((c) => (
            <p
              key={c.id}
              className={`text-sm px-3 py-2 rounded-lg leading-snug ${contributor.color} ${contributor.textColor}`}
            >
              {c.content}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
