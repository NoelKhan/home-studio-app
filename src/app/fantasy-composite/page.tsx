'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FantasyCompositePage() {
  const elements = [
    { element: 'Stock images', use: 'Background, elements' },
    { element: 'Model shots', use: 'Main subject' },
    { element: 'Lighting effects', use: 'Magic, glow' },
    { element: 'Particles/overlays', use: 'Atmosphere' }
  ];

  const workflow = [
    { step: 'Concept sketch', time: 'Planning' },
    { step: 'Gather assets', time: 'Collection' },
    { step: 'Base composite', time: 'Assembly' },
    { step: 'Light & color', time: 'Finishing' }
  ];

  const tips = [
    'Match lighting angles',
    'Color grade together',
    'Add shadows for realism',
    'Blend edges carefully',
    'Use adjustment layers',
    'Non-destructive edits',
    'Study painting masters',
    'Practice frequently'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🧙 Fantasy Composite</h1>
        <p className="text-gray-400 mb-8">Create magical worlds</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">🎨 Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{e.element}</span>
                <span className="text-gray-400">{e.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">📋 Workflow</h2>
            {workflow.map((w, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{w.step}</span>
                <span className="text-gray-400">{w.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-rose-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Composite Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}