'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BracketingGuidePage() {
  const types = [
    { type: 'Exposure bracketing', use: 'HDR, safety' },
    { type: 'Focus bracketing', use: 'Focus stacking' },
    { type: 'White balance', use: 'Color options' },
    { type: 'Flash bracketing', use: 'Exposure variety' },
    { type: 'ISO bracketing', use: 'Noise comparison' }
  ];

  const settings = [
    { setting: '3-shot bracket', interval: '±1-2 stops' },
    { setting: '5-shot bracket', interval: '±1 stop each' },
    { setting: '7-shot bracket', interval: '±0.5-1 stop' },
    { setting: '9-shot bracket', interval: 'Extreme DR' },
    { setting: 'Auto bracket', interval: 'Camera controlled' }
  ];

  const tips = [
    'Tripod essential for HDR',
    'Use timer or remote',
    'Check histogram coverage',
    'RAW for flexibility',
    'Faster shutter first',
    'Mirror lockup helps',
    'Consistent aperture',
    'Safety brackets valuable'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📸 Bracketing Guide</h1>
        <p className="text-gray-400 mb-8">Multiple exposure techniques</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">📋 Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{t.type}</span>
                <span className="text-gray-500">{t.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">⚙️ Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{s.setting}</span>
                <span className="text-gray-500">{s.interval}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Bracketing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-rose-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}