'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function IphonePhotoPage() {
  const features = [
    { feature: 'ProRAW', benefit: 'Full editing control' },
    { feature: 'Photographic Styles', benefit: 'Personalized look' },
    { feature: 'Cinematic mode', benefit: 'Video depth' },
    { feature: 'Night mode', benefit: 'Low light' },
    { feature: 'Live Photos', benefit: 'Motion capture' }
  ];

  const proTips = [
    { tip: 'ProRAW for edits', when: 'Important shots' },
    { tip: 'Action mode', when: 'Moving video' },
    { tip: 'Portrait lighting', when: 'Studio effects' },
    { tip: '48MP mode', when: 'Max detail' },
    { tip: 'Macro', when: 'Close-ups' }
  ];

  const tips = [
    'Enable ProRAW',
    'Try photographic styles',
    'Use portrait mode',
    'Night mode auto',
    'Lock focus/exposure',
    'Live photos for moments',
    'Explore all lenses',
    'Edit in Photos app'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🍎 iPhone Photography</h1>
        <p className="text-gray-400 mb-8">iOS camera mastery</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-gray-400">📱 Key Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-gray-300">{f.feature}</span>
                <span className="text-gray-500">{f.benefit}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-slate-400">🔧 Pro Tips</h2>
            {proTips.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-slate-300">{p.tip}</span>
                <span className="text-gray-500">{p.when}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-800/50 to-slate-800/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 iPhone Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-gray-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}