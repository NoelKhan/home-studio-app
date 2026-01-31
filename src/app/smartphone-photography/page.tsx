'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SmartphonePhotographyPage() {
  const advantages = [
    { advantage: 'Always with you', benefit: 'Never miss a shot' },
    { advantage: 'Computational photography', benefit: 'HDR, Night mode' },
    { advantage: 'Instant sharing', benefit: 'Social media ready' },
    { advantage: 'Lightweight', benefit: 'Easy travel' },
    { advantage: 'Video capable', benefit: '4K on most phones' }
  ];

  const limitations = [
    { limitation: 'Small sensor', workaround: 'Good light helps' },
    { limitation: 'Digital zoom', workaround: 'Use feet zoom' },
    { limitation: 'Low light noise', workaround: 'Use night mode' },
    { limitation: 'Shallow DOF hard', workaround: 'Portrait mode' }
  ];

  const tips = [
    'Clean your lens!',
    'Use gridlines',
    'Tap to focus/expose',
    'Lock exposure/focus',
    'Use Pro/Manual mode',
    'Shoot in RAW',
    'Avoid digital zoom',
    'Use natural light'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📱 Smartphone Photography</h1>
        <p className="text-gray-400 mb-8">The camera you always have</p>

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
          <h2 className="text-xl font-bold mb-4">💡 Phone Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}