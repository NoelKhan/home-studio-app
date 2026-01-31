'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function InteriorArchitecturePage() {
  const elements = [
    { element: 'Lines/angles', creates: 'Geometric interest' },
    { element: 'Light sources', creates: 'Atmosphere, direction' },
    { element: 'Textures', creates: 'Material interest' },
    { element: 'Details', creates: 'Craftsmanship' },
    { element: 'Space flow', creates: 'Architectural intent' }
  ];

  const techniques = [
    { tech: 'Wide angle', effect: 'Show full space' },
    { tech: 'Tilt-shift', effect: 'Correct verticals' },
    { tech: 'Bracketing', effect: 'Handle contrast' },
    { tech: 'Tripod', effect: 'Sharpness, low ISO' },
    { tech: 'Natural light', effect: 'Authentic mood' }
  ];

  const tips = [
    'Level camera carefully',
    'Correct verticals',
    'Natural light preferred',
    'Use tripod always',
    'Shoot at eye level',
    'Include scale elements',
    'Wait for empty spaces',
    'Bracket exposures'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏛️ Interior Architecture</h1>
        <p className="text-gray-400 mb-8">Indoor spaces</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📷 Key Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{e.element}</span>
                <span className="text-gray-500">{e.creates}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">🔧 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{t.tech}</span>
                <span className="text-gray-500">{t.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Interior Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}