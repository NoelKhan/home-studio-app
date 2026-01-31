'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function HalideAppPage() {
  const features = [
    { feature: 'Manual controls', use: 'Full camera control' },
    { feature: 'RAW capture', use: 'DNG files' },
    { feature: 'Focus peaking', use: 'Manual focus aid' },
    { feature: 'Waveform/Histogram', use: 'Exposure check' }
  ];

  const proFeatures = [
    { feature: 'Process Zero', use: 'Raw sensor look' },
    { feature: 'Neural AF', use: 'Smart focus' },
    { feature: 'Depth capture', use: 'Portrait depth' },
    { feature: 'ProRAW support', use: 'Apple ProRAW' }
  ];

  const tips = [
    'Best iPhone camera app',
    'Gesture controls intuitive',
    'Process Zero = unique look',
    'Shoot RAW for editing',
    'Focus peaking for macro',
    'Histogram while shooting',
    'Quick settings swipe',
    'Worth the price'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Halide App</h1>
        <p className="text-gray-400 mb-8">Pro iPhone camera</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">📱 Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{f.feature}</span>
                <span className="text-gray-400">{f.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🌟 Pro Features</h2>
            {proFeatures.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{f.feature}</span>
                <span className="text-gray-400">{f.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Halide Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}