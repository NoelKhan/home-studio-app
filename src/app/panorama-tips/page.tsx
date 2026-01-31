'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PanoramaTipsPage() {
  const techniques = [
    { technique: 'Single Row', overlap: '30-50%', use: 'Standard panos' },
    { technique: 'Multi Row', overlap: '30% both ways', use: 'Large scenes' },
    { technique: 'Vertorama', overlap: '30%', use: 'Tall subjects' },
    { technique: '360°', overlap: '30%+', use: 'VR/immersive' }
  ];

  const settings = [
    { setting: 'Mode', value: 'Manual (M)' },
    { setting: 'Focus', value: 'Manual, set once' },
    { setting: 'White Balance', value: 'Fixed/preset' },
    { setting: 'Overlap', value: '30-50% minimum' },
    { setting: 'Orientation', value: 'Often vertical' }
  ];

  const tips = [
    'Use manual everything for consistency',
    'Rotate around nodal point if possible',
    'Overlap more than you think needed',
    'Shoot vertical for more resolution',
    'Include extra frames at edges',
    'Avoid moving subjects',
    'Level your tripod head',
    'Check exposure across scene first'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏔️ Panorama Tips</h1>
        <p className="text-gray-400 mb-8">Capture wide, seamless images</p>

        <h2 className="text-2xl font-bold mb-4">🎯 Techniques</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {techniques.map((t, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{t.technique}</h3>
              <p className="text-sm text-cyan-400">Overlap: {t.overlap}</p>
              <p className="text-xs text-gray-400">Use: {t.use}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚙️ Camera Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{s.setting}</span>
                <span className="text-yellow-400">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Panorama Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}