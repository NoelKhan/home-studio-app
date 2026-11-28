'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FairUsePage() {
  const factors = [
    { factor: 'Purpose', question: 'Commercial vs educational?' },
    { factor: 'Nature', question: 'Creative vs factual work?' },
    { factor: 'Amount', question: 'How much used?' },
    { factor: 'Market effect', question: 'Damages original?' }
  ];

  const examples = [
    { use: 'Commentary/Criticism', likely: 'Often fair use' },
    { use: 'News reporting', likely: 'Often fair use' },
    { use: 'Parody', likely: 'Often fair use' },
    { use: 'Commercial ads', likely: 'Rarely fair use' }
  ];

  const tips = [
    'Fair use is not automatic',
    'Get permission when possible',
    'Transform the work',
    'Use minimal amount',
    'Don\'t compete with original',
    'Give proper credit',
    'Consult a lawyer',
    'When in doubt, license it'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📜 Fair Use</h1>
        <p className="text-gray-400 mb-8">Using others&apos; work legally</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">⚖️ Four Factors</h2>
            {factors.map((f, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-cyan-400">{f.factor}</span>
                <span className="text-gray-500 text-xs block">{f.question}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">📋 Examples</h2>
            {examples.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{e.use}</span>
                <span className="text-gray-400">{e.likely}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Fair Use Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}