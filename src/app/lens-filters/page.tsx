'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LensFiltersPage() {
  const types = [
    { type: 'UV/Clear', purpose: 'Protection' },
    { type: 'Polarizer', purpose: 'Reflection, sky' },
    { type: 'ND (solid)', purpose: 'Light reduction' },
    { type: 'Graduated ND', purpose: 'Sky balancing' },
    { type: 'Black mist', purpose: 'Halation, softness' }
  ];

  const brands = [
    { brand: 'Lee', tier: 'Pro standard' },
    { brand: 'NiSi', tier: 'Growing popular' },
    { brand: 'B+W', tier: 'Quality circular' },
    { brand: 'Hoya', tier: 'Good value' },
    { brand: 'Tiffen', tier: 'Cinema standard' }
  ];

  const tips = [
    'Quality glass matters',
    'CPL rotates to adjust',
    'Stack carefully',
    'Clean regularly',
    'Consider filter size',
    'Step-up rings useful',
    'Variable ND convenient',
    'Square system versatile'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔧 Lens Filters</h1>
        <p className="text-gray-400 mb-8">Creative light control</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📋 Filter Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.type}</span>
                <span className="text-gray-500">{t.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">🏢 Top Brands</h2>
            {brands.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{b.brand}</span>
                <span className="text-gray-500">{b.tier}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Filter Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}