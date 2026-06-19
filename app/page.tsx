'use client';

import { useBrainStore } from '@/lib/store';
import ContributorPanel from '@/components/ContributorPanel';
import BrainCanvas from '@/components/BrainCanvas';
import SynthesisPanel from '@/components/SynthesisPanel';

export default function Home() {
  const {
    contributions,
    synthesis,
    isSynthesizing,
    error,
    setSynthesis,
    setIsSynthesizing,
    setError,
    clearAll,
    exportSnapshot,
  } = useBrainStore();

  const handleSynthesise = async () => {
    setIsSynthesizing(true);
    setError(null);
    try {
      const res = await fetch('/api/synthesize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contributions }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? 'Synthesis failed');
      setSynthesis(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setIsSynthesizing(false);
    }
  };

  const handleExport = () => {
    const snapshot = exportSnapshot();
    const blob = new Blob([JSON.stringify(snapshot, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `brain-${snapshot.sessionId}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 py-8 flex flex-col gap-6">

        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">🧠 Shared Brain</h1>
            <p className="text-sm text-gray-500 mt-0.5">A collaborative AI context layer</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleExport}
              disabled={contributions.length === 0}
              className="px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-sm text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Export ↓
            </button>
            <button
              onClick={clearAll}
              disabled={contributions.length === 0}
              className="px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-sm text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Clear all
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <ContributorPanel contributorId="user1" />
          <ContributorPanel contributorId="user2" />
        </div>

        {error && (
          <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <BrainCanvas onSynthesise={handleSynthesise} isSynthesizing={isSynthesizing} />

        <SynthesisPanel result={synthesis} />

      </div>
    </main>
  );
}
