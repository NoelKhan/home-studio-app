'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FrozenMotionPage() {
  const shutters = [
    { subject: 'Walking', speed: '1/250' },
    { subject: 'Running', speed: '1/500' },
    { subject: 'Sports', speed: '1/1000' },
    { subject: 'Birds/insects', speed: '1/2000+' }
  ];

  const flash = [
    { power: '1/1 (full)', duration: '1/200' },
    { power: '1/4', duration: '1/2000' },
    { power: '1/16', duration: '1/8000' },
    { power: '1/128', duration: '1/20000+' }
  ];

  const tips = [
    'Flash freezes better',
    'Lower flash = faster',
    'High-speed sync option',
    'Burst mode helps',
    'Pre-focus zone',
    'AI tracking modes',
    'Anticipate action',
    'Fast glass helps'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚡ Frozen Motion</h1>
        <p className="text-gray-400 mb-8">Stop time perfectly</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">📸 Shutter Speeds</h2>
            {shutters.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{s.subject}</span>
                <span className="text-gray-400">{s.speed}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">⚡ Flash Duration</h2>
            {flash.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{f.power}</span>
                <span className="text-gray-400">{f.duration}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Freeze Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}