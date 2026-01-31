'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function RicohCamerasPage() {
  const bodies = [
    { model: 'GR IIIx', tier: '40mm compact' },
    { model: 'GR III', tier: '28mm compact' },
    { model: 'GR III HDF', tier: 'Soft filter edition' },
    { model: 'Theta X', tier: '360 camera' },
    { model: 'WG-7', tier: 'Rugged compact' }
  ];

  const features = [
    { feature: 'APS-C in pocket', benefit: 'Quality portability' },
    { feature: 'Snap focus', benefit: 'Street speed' },
    { feature: 'Image control', benefit: 'JPEG styles' },
    { feature: 'Macro mode', benefit: 'Close focus' },
    { feature: 'Dust removal', benefit: 'Sensor clean' }
  ];

  const tips = [
    'Street photography king',
    'Always with you',
    'Zone focus mastery',
    'Great JPEG engine',
    'Pocket full-frame eq.',
    'Custom presets',
    'Touch screen control',
    'Battery backup needed'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Ricoh Cameras</h1>
        <p className="text-gray-400 mb-8">Compact excellence</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-sky-400">📸 Camera Models</h2>
            {bodies.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-sky-400">{b.model}</span>
                <span className="text-gray-500">{b.tier}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">✨ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{f.feature}</span>
                <span className="text-gray-500">{f.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-sky-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Ricoh Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-sky-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}