'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ICCProfilePage() {
  const profiles = [
    { type: 'Monitor Profile', purpose: 'Display calibration' },
    { type: 'Printer Profile', purpose: 'Print output' },
    { type: 'Paper Profile', purpose: 'Specific paper types' },
    { type: 'Lab Profile', purpose: 'Match lab output' }
  ];

  const calibrators = [
    { device: 'X-Rite i1Display', level: 'Pro', features: 'Ambient light' },
    { device: 'Datacolor Spyder', level: 'Mid', features: 'Good value' },
    { device: 'Calibrite ColorChecker', level: 'Pro', features: 'Display/Print' },
    { device: 'X-Rite i1Studio', level: 'Pro', features: 'All-in-one' }
  ];

  const tips = [
    'Download lab ICC profiles',
    'Install profiles correctly',
    'Recalibrate after updates',
    'Match profile to paper',
    'Rendering intent matters',
    'Perceptual for photos',
    'Relative colorimetric for graphics',
    'Test with known images'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔬 ICC Profile</h1>
        <p className="text-gray-400 mb-8">Color profile management</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📋 Profile Types</h2>
            {profiles.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{p.type}</span>
                <span className="text-gray-400">{p.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📏 Calibrators</h2>
            {calibrators.map((c, i) => (
              <div key={i} className="mb-2">
                <span className="text-orange-400 font-semibold">{c.device}</span>
                <p className="text-xs text-gray-400">{c.level} | {c.features}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 ICC Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}