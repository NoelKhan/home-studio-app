'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LensFiltersGuidePage() {
  const filters = [
    { type: 'UV/Clear', purpose: 'Lens protection', effect: 'Minimal' },
    { type: 'Polarizer (CPL)', purpose: 'Reduce reflections', effect: 'Saturate, darken sky' },
    { type: 'ND (Neutral Density)', purpose: 'Reduce light', effect: 'Long exposures' },
    { type: 'Graduated ND', purpose: 'Balance exposure', effect: 'Darken sky only' },
    { type: 'Black mist', purpose: 'Cinematic look', effect: 'Soft highlights' },
    { type: 'Close-up', purpose: 'Macro on budget', effect: 'Magnification' }
  ];

  const systems = [
    { system: 'Screw-on', pros: 'Simple, secure', cons: 'Need per lens size' },
    { system: 'Square/rectangular', pros: 'One set fits all', cons: 'Holder required' },
    { system: 'Magnetic', pros: 'Quick swap', cons: 'Premium price' }
  ];

  const tips = [
    'Quality glass matters',
    'Step-up rings save money',
    'CPL for landscapes',
    'ND for video/water',
    'Avoid stacking many',
    'Clean regularly',
    'Protect from scratches',
    'B+W, Hoya, NiSi quality'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔘 Lens Filters Guide</h1>
        <p className="text-gray-400 mb-8">Essential filter knowledge</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">🔍 Filter Types</h2>
            {filters.map((f, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-violet-400">{f.type}</div>
                <div className="text-gray-500">{f.purpose} • {f.effect}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">⚙️ Systems</h2>
            {systems.map((s, i) => (
              <div key={i} className="mb-3 text-sm">
                <div className="text-purple-400 font-medium">{s.system}</div>
                <div className="text-gray-500">✓ {s.pros}</div>
                <div className="text-gray-600">✗ {s.cons}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Filter Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}