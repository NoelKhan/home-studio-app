'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function NoirStylePage() {
  const elements = [
    { element: 'High contrast', role: 'Drama' },
    { element: 'Deep shadows', role: 'Mystery' },
    { element: 'Harsh light', role: 'Tension' },
    { element: 'B&W or muted', role: 'Mood' }
  ];

  const lighting = [
    { setup: 'Single hard light', effect: 'Classic noir' },
    { setup: 'Window blinds', effect: 'Striped shadows' },
    { setup: 'Low angle', effect: 'Sinister' },
    { setup: 'Rim/edge light', effect: 'Separation' }
  ];

  const tips = [
    'Study film noir movies',
    'Hard light sources',
    'Embrace dark shadows',
    'Minimal fill light',
    'Smoke/fog adds atmosphere',
    'B&W conversion',
    'Grain adds mood',
    'Dutch angles work'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎬 Noir Style</h1>
        <p className="text-gray-400 mb-8">Cinematic darkness</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-gray-300">🎭 Key Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-gray-300">{e.element}</span>
                <span className="text-gray-500">{e.role}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-gray-300">💡 Lighting</h2>
            {lighting.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-gray-300">{l.setup}</span>
                <span className="text-gray-500">{l.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-800/50 to-gray-700/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Noir Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-gray-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}