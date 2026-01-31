'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function GoProGuidePage() {
  const models = [
    { model: 'Hero 13 Black', tier: 'Latest flagship' },
    { model: 'Hero 12 Black', tier: 'Great value' },
    { model: 'Max', tier: '360 action' },
    { model: 'Bones', tier: 'FPV lightweight' },
    { model: 'Hero Session', tier: 'Compact legacy' }
  ];

  const features = [
    { feature: 'HyperSmooth', benefit: 'Stabilization' },
    { feature: 'TimeWarp', benefit: 'Smooth timelapse' },
    { feature: 'SuperView', benefit: 'Ultra wide' },
    { feature: 'GP-Log', benefit: 'Color grading' },
    { feature: 'Modular system', benefit: 'Expandability' }
  ];

  const tips = [
    'Mount everything',
    'Extra batteries essential',
    'Protect the lens',
    'Use ND filters',
    'Proper storage',
    'Regular firmware updates',
    'Waterproof housing',
    'Backup frequently'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 GoPro Guide</h1>
        <p className="text-gray-400 mb-8">Action camera mastery</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📸 Models</h2>
            {models.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{m.model}</span>
                <span className="text-gray-500">{m.tier}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">✨ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{f.feature}</span>
                <span className="text-gray-500">{f.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 GoPro Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}