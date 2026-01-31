'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CameraStrapPage() {
  const types = [
    { type: 'Neck Strap', style: 'Traditional', comfort: 'Moderate' },
    { type: 'Sling Strap', style: 'Cross-body', comfort: 'Good' },
    { type: 'Dual Strap', style: 'Two cameras', comfort: 'Varies' },
    { type: 'Hand Strap', style: 'Grip only', comfort: 'Minimal' },
    { type: 'Wrist Strap', style: 'Compact', comfort: 'Light' }
  ];

  const features = [
    { feature: 'Padding', benefit: 'Neck comfort' },
    { feature: 'Quick Release', benefit: 'Fast transitions' },
    { feature: 'Width', benefit: 'Weight distribution' },
    { feature: 'Material', benefit: 'Durability/comfort' },
    { feature: 'Anchors', benefit: 'Connection points' }
  ];

  const tips = [
    'Match strap to shooting style',
    'Wider is more comfortable',
    'Sling for action shooting',
    'Dual strap for events',
    'Quick release saves time',
    'Check connection regularly',
    'Don\'t trust cheap straps',
    'Test before critical shoots'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👔 Camera Strap</h1>
        <p className="text-gray-400 mb-8">Carry your camera comfortably</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📦 Strap Types</h2>
            {types.map((t, i) => (
              <div key={i} className="mb-2">
                <span className="text-blue-400 font-semibold">{t.type}</span>
                <p className="text-xs text-gray-400">{t.style} | Comfort: {t.comfort}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">✨ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{f.feature}</span>
                <span className="text-gray-400">{f.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Strap Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}