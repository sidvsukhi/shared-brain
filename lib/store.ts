import { create } from 'zustand';
import {
  Contribution,
  ContributorId,
  CONTRIBUTORS,
  SynthesisResult,
  BrainSnapshot,
} from './types';

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function generateSessionId(): string {
  return `brain-${Date.now().toString(36)}`;
}

function buildSystemPrompt(contributions: Contribution[]): string {
  if (contributions.length === 0) return '';

  const grouped: Record<ContributorId, string[]> = { user1: [], user2: [] };
  for (const c of contributions) {
    grouped[c.contributorId].push(`- ${c.content}`);
  }

  const lines = [
    '# Shared Brain Context',
    '',
    'This is a shared collaborative context contributed by multiple people.',
    'Use it to give AI-aware, context-rich answers that bridge both contributors.',
    '',
  ];

  for (const [id, items] of Object.entries(grouped)) {
    if (items.length === 0) continue;
    const name = CONTRIBUTORS[id as ContributorId].name;
    lines.push(`## ${name}'s contributions`);
    lines.push(...items);
    lines.push('');
  }

  return lines.join('\n');
}

interface BrainStore {
  sessionId: string;
  contributions: Contribution[];
  synthesis: SynthesisResult | null;
  isSynthesizing: boolean;
  error: string | null;

  // Actions
  addContribution: (contributorId: ContributorId, content: string) => void;
  removeContribution: (id: string) => void;
  setSynthesis: (result: SynthesisResult | null) => void;
  setIsSynthesizing: (value: boolean) => void;
  setError: (error: string | null) => void;
  clearAll: () => void;
  exportSnapshot: () => BrainSnapshot;
}

export const useBrainStore = create<BrainStore>((set, get) => ({
  sessionId: generateSessionId(),
  contributions: [],
  synthesis: null,
  isSynthesizing: false,
  error: null,

  addContribution: (contributorId, content) => {
    const trimmed = content.trim();
    if (!trimmed) return;
    const contribution: Contribution = {
      id: generateId(),
      contributorId,
      content: trimmed,
      timestamp: Date.now(),
    };
    set((state) => ({
      contributions: [...state.contributions, contribution],
      synthesis: null, // invalidate synthesis on new input
    }));
  },

  removeContribution: (id) => {
    set((state) => ({
      contributions: state.contributions.filter((c) => c.id !== id),
      synthesis: null,
    }));
  },

  setSynthesis: (result) => set({ synthesis: result }),
  setIsSynthesizing: (value) => set({ isSynthesizing: value }),
  setError: (error) => set({ error }),

  clearAll: () =>
    set({
      contributions: [],
      synthesis: null,
      error: null,
      sessionId: generateSessionId(),
    }),

  exportSnapshot: () => {
    const { sessionId, contributions, synthesis } = get();
    return {
      sessionId,
      exportedAt: new Date().toISOString(),
      contributions,
      synthesis,
      asSystemPrompt: buildSystemPrompt(contributions),
    };
  },
}));
