'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LensAdaptersPage() {
  const adapterTypes = [
    { type: 'Simple Mount', feature: 'Mechanical only', af: 'Manual focus', cost: '$20-100' },
    { type: 'Smart Adapter', feature: 'Electronic contacts', af: 'AF supported', cost: '$100-400' },
    { type: 'Speed Booster', feature: 'Increases light/FOV', af: 'Varies', cost: '$200-800' },
    { type: 'Tilt-Shift', feature: 'Creative effects', af: 'Manual', cost: '$100-300' }
  ];

  const considerations = [
    { factor: 'Flange Distance', note: 'Adapter must fit between' },
    { factor: 'Image Circle', note: 'Full frame vs crop' },
    { factor: 'AF Performance', note: 'May be slower/limited' },
    { factor: 'Image Quality', note: 'Extra glass can affect' },
    { factor: 'Stabilization', note: 'IBIS may not communicate' }
  ];

  const tips = [
    'Buy quality adapters for best results',
    'Test AF thoroughly before shoots',
    'Manual focus may be more reliable',
    'Check for infinity focus',
    'Research compatibility carefully',
    'Consider native lenses for critical work'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔌 Lens Adapters</h1>
        <p className="text-gray-400 mb-8">Use different lenses on your camera</p>

        <h2 className="text-2xl font-bold mb-4">🔧 Adapter Types</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {adapterTypes.map((a, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{a.type}</h3>
              <p className="text-sm text-cyan-400">{a.feature}</p>
              <p className="text-xs text-gray-400">AF: {a.af} | {a.cost}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚠️ Considerations</h2>
            {considerations.map((c, i) => (
              <div key={i} className="mb-3">
                <span className="text-yellow-400 font-semibold">{c.factor}</span>
                <p className="text-sm text-gray-400">{c.note}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Adapter Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}