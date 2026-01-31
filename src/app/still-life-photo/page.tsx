'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function StillLifePhotoPage() {
  const elements = [
    { element: 'Subject selection', tip: 'Complementary objects' },
    { element: 'Arrangement', tip: 'Rule of odds, triangles' },
    { element: 'Lighting', tip: 'Directional, controlled' },
    { element: 'Background', tip: 'Simple, complementary' },
    { element: 'Props', tip: 'Support the story' },
    { element: 'Color palette', tip: 'Harmonious or contrasting' }
  ];

  const lighting = [
    { setup: 'Window light', mood: 'Natural, soft' },
    { setup: 'Single softbox', mood: 'Controlled, directional' },
    { setup: 'Backlight', mood: 'Rim, translucent objects' },
    { setup: 'Diffused overhead', mood: 'Food photography style' },
    { setup: 'Light painting', mood: 'Dramatic, selective' }
  ];

  const tips = [
    'Take your time',
    'Small changes matter',
    'Try different angles',
    'Control every element',
    'Build layers',
    'Color harmony',
    'Negative space',
    'Tell a story'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🍎 Still Life Photography</h1>
        <p className="text-gray-400 mb-8">Arranged object compositions</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📋 Key Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{e.element}</span>
                <span className="text-gray-500">{e.tip}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">💡 Lighting Setups</h2>
            {lighting.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{l.setup}</span>
                <span className="text-gray-500">{l.mood}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Still Life Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}