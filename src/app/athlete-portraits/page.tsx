'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AthletePortraitsPage() {
  const types = [
    { type: 'Environmental', setting: 'On field/court' },
    { type: 'Studio', setting: 'Controlled lighting' },
    { type: 'Action portrait', setting: 'Mid-motion' },
    { type: 'Post-game', setting: 'Raw emotion' },
    { type: 'Equipment focus', setting: 'Gear as story' }
  ];

  const lighting = [
    { setup: 'Natural sideline', look: 'Documentary' },
    { setup: 'Stadium lights', look: 'Dramatic rim' },
    { setup: 'Portable strobe', look: 'Controlled' },
    { setup: 'Beauty dish', look: 'Flattering' },
    { setup: 'Dramatic hard', look: 'Edgy, intense' }
  ];

  const tips = [
    'Show personality',
    'Include gear/uniform',
    'Capture intensity',
    'Use their environment',
    'Quick sessions work',
    'Direct confidently',
    'Capture authentic',
    'Post-game emotion'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👤 Athlete Portraits</h1>
        <p className="text-gray-400 mb-8">Sports portraiture</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📷 Portrait Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.type}</span>
                <span className="text-gray-500">{t.setting}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">💡 Lighting</h2>
            {lighting.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{l.setup}</span>
                <span className="text-gray-500">{l.look}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Portrait Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}