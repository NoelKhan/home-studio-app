'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SpeedlightGuidePage() {
  const techniques = [
    { technique: 'Bounce flash', effect: 'Soft, natural light' },
    { technique: 'Direct + diffuser', effect: 'Fill light' },
    { technique: 'Off-camera', effect: 'Directional drama' },
    { technique: 'Rear curtain', effect: 'Motion trails' },
    { technique: 'Multiple flash', effect: 'Studio anywhere' }
  ];

  const settings = [
    { setting: 'TTL mode', use: 'Quick shooting' },
    { setting: 'Manual', use: 'Consistent output' },
    { setting: 'Flash EC', use: 'Fine tune TTL' },
    { setting: 'Zoom head', use: 'Match lens' },
    { setting: 'Groups', use: 'Multi-flash ratios' }
  ];

  const tips = [
    'Master bounce first',
    'Use flash EC',
    'Understand guide numbers',
    'High speed sync costs power',
    'Recycle time matters',
    'Eneloop batteries',
    'Practice in manual',
    'Combine with ambient'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💥 Speedlight Guide</h1>
        <p className="text-gray-400 mb-8">Mastering portable flash</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-fuchsia-400">🎯 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-fuchsia-400">{t.technique}</span>
                <span className="text-gray-500">{t.effect}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">⚙️ Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{s.setting}</span>
                <span className="text-gray-500">{s.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-fuchsia-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Speedlight Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-fuchsia-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}