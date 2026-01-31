'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MobilePhotographyPage() {
  const advantages = [
    { advantage: 'Always with you', benefit: 'Never miss a shot' },
    { advantage: 'Instant editing', benefit: 'Edit on device' },
    { advantage: 'Quick sharing', benefit: 'Social media ready' },
    { advantage: 'Lightweight', benefit: 'No heavy gear' },
    { advantage: 'Computational', benefit: 'AI processing' }
  ];

  const limitations = [
    { limitation: 'Small sensor', workaround: 'Good light helps' },
    { limitation: 'Limited zoom', workaround: 'Move closer' },
    { limitation: 'Low light noise', workaround: 'Night mode, tripod' },
    { limitation: 'Less control', workaround: 'Pro mode apps' },
    { limitation: 'No RAW default', workaround: 'ProRAW, DNG apps' }
  ];

  const tips = [
    'Clean the lens',
    'Use gridlines',
    'Tap to focus',
    'Lock exposure',
    'Try portrait mode',
    'Explore pro mode',
    'Edit thoughtfully',
    'Backup photos'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📱 Mobile Photography</h1>
        <p className="text-gray-400 mb-8">Your phone as camera</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">✅ Advantages</h2>
            {advantages.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{a.advantage}</span>
                <span className="text-gray-500">{a.benefit}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">⚠️ Limitations</h2>
            {limitations.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{l.limitation}</span>
                <span className="text-gray-500">{l.workaround}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Mobile Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}