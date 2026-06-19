export type ContributorId = 'user1' | 'user2';

export interface Contributor {
  id: ContributorId;
  name: string;
  color: string;       // Tailwind bg class
  textColor: string;   // Tailwind text class
  borderColor: string; // Tailwind border class
}

export const CONTRIBUTORS: Record<ContributorId, Contributor> = {
  user1: {
    id: 'user1',
    name: 'You',
    color: 'bg-teal-50',
    textColor: 'text-teal-800',
    borderColor: 'border-teal-300',
  },
  user2: {
    id: 'user2',
    name: 'Friend',
    color: 'bg-orange-50',
    textColor: 'text-orange-800',
    borderColor: 'border-orange-300',
  },
};

export interface Contribution {
  id: string;
  contributorId: ContributorId;
  content: string;
  timestamp: number;
}

export interface SynthesisResult {
  overview: string;
  connections: string[];
  tensions: string[];
  nextSteps: string[];
}

export interface BrainSnapshot {
  sessionId: string;
  exportedAt: string;
  contributions: Contribution[];
  synthesis: SynthesisResult | null;
  asSystemPrompt: string;
}
