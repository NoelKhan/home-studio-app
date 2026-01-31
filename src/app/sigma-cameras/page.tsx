'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SigmaCamerasPage() {
  const bodies = [
    { model: 'fp L', tier: 'Compact full-frame' },
    { model: 'fp', tier: 'Cinema compact' },
    { model: 'sd Quattro H', tier: 'APS-H Foveon' },
    { model: 'sd Quattro', tier: 'APS-C Foveon' },
    { model: 'dp Quattro', tier: 'Fixed lens compact' }
  ];

  const lenses = [
    { lens: 'Art 35mm f/1.4', use: 'Benchmark prime' },
    { lens: 'Art 50mm f/1.4', use: 'Standard art' },
    { lens: 'Art 24-70mm f/2.8', use: 'Pro zoom' },
    { lens: 'Art 85mm f/1.4', use: 'Portrait master' },
    { lens: 'Art 14-24mm f/2.8', use: 'Ultra wide' }
  ];

  const tips = [
    'Foveon unique look',
    'Art lenses excellent',
    'L-mount alliance',
    'Value performance',
    'Made in Japan',
    'Compact full-frame',
    'Cinema features',
    'Third-party leader'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Sigma Cameras</h1>
        <p className="text-gray-400 mb-8">Innovative imaging</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-fuchsia-400">📸 Camera Bodies</h2>
            {bodies.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-fuchsia-400">{b.model}</span>
                <span className="text-gray-500">{b.tier}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">🔭 Art Lenses</h2>
            {lenses.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{l.lens}</span>
                <span className="text-gray-500">{l.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-fuchsia-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Sigma Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-fuchsia-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}