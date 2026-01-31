'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MountainLandscapesPage() {
  const elements = [
    { element: 'Peaks', approach: 'Telephoto compression, drama' },
    { element: 'Valleys', approach: 'Depth, leading lines' },
    { element: 'Alpine lakes', approach: 'Reflections, color' },
    { element: 'Forests', approach: 'Layers, mist, scale' },
    { element: 'Snow/ice', approach: 'Texture, contrast' }
  ];

  const considerations = [
    { factor: 'Altitude', impact: 'Thin air, weather changes' },
    { factor: 'Weather', impact: 'Rapidly changing conditions' },
    { factor: 'Access', impact: 'Hiking, weight considerations' },
    { factor: 'Timing', impact: 'Alpenglow, golden hour' },
    { factor: 'Safety', impact: 'Plan, prepare, inform others' }
  ];

  const tips = [
    'Alpenglow is magical',
    'Arrive before sunrise',
    'Include foreground interest',
    'Layer composition',
    'Telephoto for compression',
    'Wide for grandeur',
    'Weather adds drama',
    'Pack light but prepared'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏔️ Mountain Landscapes</h1>
        <p className="text-gray-400 mb-8">Alpine majesty</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">📷 Key Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{e.element}</span>
                <span className="text-gray-500">{e.approach}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">⚠️ Considerations</h2>
            {considerations.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{c.factor}</span>
                <span className="text-gray-500">{c.impact}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Mountain Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-indigo-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}