'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MacroLensesPage() {
  const features = [
    { feature: '1:1 magnification', benefit: 'True macro' },
    { feature: 'Close focus', benefit: 'Tiny subjects' },
    { feature: 'Flat field', benefit: 'Document copying' },
    { feature: 'Portrait use', benefit: 'Sharp at distance' },
    { feature: 'Manual focus ring', benefit: 'Precise control' }
  ];

  const popular = [
    { focal: '60mm', use: 'APS-C standard' },
    { focal: '90/100mm', use: 'Most popular' },
    { focal: '105mm', use: 'Working distance' },
    { focal: '150-180mm', use: 'Insects, shy subjects' },
    { focal: '50mm', use: 'Budget option' }
  ];

  const tips = [
    'Use a tripod',
    'Focus stacking helps',
    'DOF very shallow',
    'Diffused light ideal',
    'Wind is enemy',
    'Flash often needed',
    'Manual focus preferred',
    'Focus rails useful'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔭 Macro Lenses</h1>
        <p className="text-gray-400 mb-8">Extreme close-up</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">✨ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{f.feature}</span>
                <span className="text-gray-500">{f.benefit}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">📐 Popular Focals</h2>
            {popular.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{p.focal}</span>
                <span className="text-gray-500">{p.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Macro Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}