'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function InsectPhotographyPage() {
  const gear = [
    { item: 'Macro lens', spec: '90-105mm, 1:1' },
    { item: 'Ring flash', spec: 'Even macro light' },
    { item: 'Twin flash', spec: 'Directional control' },
    { item: 'Extension tubes', spec: 'Budget magnification' },
    { item: 'Tripod', spec: 'Stability for stacking' }
  ];

  const techniques = [
    { tech: 'Focus stacking', benefit: 'Full depth of field' },
    { tech: 'Flash diffusion', benefit: 'Soft, even light' },
    { tech: 'Early morning', benefit: 'Insects sluggish' },
    { tech: 'Handheld', benefit: 'Follow active insects' },
    { tech: 'High magnification', benefit: 'Detail revelation' }
  ];

  const tips = [
    'Early morning = slow insects',
    'Use flash outdoors',
    'Diffuse your flash',
    'Focus stack for depth',
    'Shoot parallel to subject',
    'Eye detail matters',
    'Find good specimens',
    'Patience essential'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🐝 Insect Photography</h1>
        <p className="text-gray-400 mb-8">Macro world</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📷 Gear</h2>
            {gear.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{g.item}</span>
                <span className="text-gray-500">{g.spec}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">🔧 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{t.tech}</span>
                <span className="text-gray-500">{t.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Insect Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}