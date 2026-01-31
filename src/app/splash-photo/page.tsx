'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SplashPhotoPage() {
  const equipment = [
    { item: 'Flash/strobe', purpose: 'Freeze motion' },
    { item: 'Backdrop (cleanable)', purpose: 'Easy cleanup' },
    { item: 'Container/tank', purpose: 'Controlled drops' },
    { item: 'Tripod', purpose: 'Consistency' },
    { item: 'Remote trigger', purpose: 'Timing' }
  ];

  const settings = [
    { setting: 'Flash power', value: 'Low (1/16-1/128)' },
    { setting: 'Shutter sync', value: '1/200-1/250 sec' },
    { setting: 'Aperture', value: 'f/8-f/11' },
    { setting: 'ISO', value: '100-200' },
    { setting: 'Focus', value: 'Manual, pre-focus' }
  ];

  const tips = [
    'Flash freezes motion',
    'Lower power = shorter duration',
    'Manual focus essential',
    'Lots of repetition needed',
    'Prepare for mess',
    'Use colored liquids/lights',
    'Timing is everything',
    'Water drops need practice'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💧 Splash Photography</h1>
        <p className="text-gray-400 mb-8">Freeze liquid in motion</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🛠️ Equipment</h2>
            {equipment.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{e.item}</span>
                <span className="text-gray-400">{e.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📷 Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{s.setting}</span>
                <span className="text-gray-400">{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Splash Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}