'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SmokePhotoPage() {
  const setup = [
    { item: 'Incense sticks', purpose: 'Smoke source' },
    { item: 'Black backdrop', purpose: 'Contrast' },
    { item: 'Side flash', purpose: 'Illuminate smoke' },
    { item: 'Dark room', purpose: 'Control light' },
    { item: 'Snoot/grid', purpose: 'Direct light' }
  ];

  const settings = [
    { setting: 'Aperture', value: 'f/8-f/11' },
    { setting: 'Shutter', value: '1/200 sec (sync)' },
    { setting: 'ISO', value: '100-200' },
    { setting: 'Flash', value: 'Side angle, low power' },
    { setting: 'Background', value: 'Pure black' }
  ];

  const tips = [
    'Ventilate the room',
    'Side lighting essential',
    'Black background required',
    'No wind/drafts',
    'Patience for shapes',
    'Invert colors in post',
    'Add color in editing',
    'Composite multiple shots'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌫️ Smoke Photography</h1>
        <p className="text-gray-400 mb-8">Capture ethereal smoke shapes</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-gray-300">🛠️ Setup</h2>
            {setup.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-gray-300">{s.item}</span>
                <span className="text-gray-400">{s.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📷 Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{s.setting}</span>
                <span className="text-gray-400">{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-800 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Smoke Photo Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}