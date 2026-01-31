'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotojournalismEthicsPage() {
  const principles = [
    { principle: 'Truthfulness', means: 'No manipulation' },
    { principle: 'Accuracy', means: 'Correct captions' },
    { principle: 'Fairness', means: 'Balanced coverage' },
    { principle: 'Independence', means: 'No conflicts' },
    { principle: 'Accountability', means: 'Stand by work' }
  ];

  const donts = [
    { avoid: 'Staging photos', why: 'Deception' },
    { avoid: 'Misleading crops', why: 'Changes context' },
    { avoid: 'Excessive editing', why: 'Alters reality' },
    { avoid: 'Paying subjects', why: 'Corrupts behavior' },
    { avoid: 'Re-enactments', why: 'Not documentary' }
  ];

  const tips = [
    'Never stage shots',
    'Accurate captions',
    'Minimal editing only',
    'Respect dignity',
    'Get permission',
    'Consider impact',
    'Be transparent',
    'Preserve RAW files'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚖️ Photojournalism Ethics</h1>
        <p className="text-gray-400 mb-8">Truth in imagery</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">✅ Principles</h2>
            {principles.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{p.principle}</span>
                <span className="text-gray-500">{p.means}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">❌ Avoid</h2>
            {donts.map((d, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{d.avoid}</span>
                <span className="text-gray-500">{d.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Ethics Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}