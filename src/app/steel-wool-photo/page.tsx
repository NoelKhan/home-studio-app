'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SteelWoolPhotoPage() {
  const supplies = [
    { item: '#0000 steel wool', role: 'Finest grade, burns best' },
    { item: 'Whisk + string', role: 'Spinning cage' },
    { item: '9V battery', role: 'Ignition source' },
    { item: 'Fire extinguisher', role: 'Safety essential' },
    { item: 'Gloves', role: 'Hand protection' }
  ];

  const settings = [
    { setting: 'Shutter', value: '10-30 seconds' },
    { setting: 'Aperture', value: 'f/8-11' },
    { setting: 'ISO', value: '100-200' },
    { setting: 'Focus', value: 'Manual, pre-set' },
    { setting: 'Mode', value: 'Bulb or manual' }
  ];

  const tips = [
    'Safety first always',
    'Fire extinguisher ready',
    'Wet surroundings',
    'Avoid dry grass',
    'Wear non-flammable clothes',
    'Scout location safety',
    'Spin consistently',
    'Multiple attempts'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎆 Steel Wool Photography</h1>
        <p className="text-gray-400 mb-8">Spinning fire sparks</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">🔧 Supplies</h2>
            {supplies.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{s.item}</span>
                <span className="text-gray-500">{s.role}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📷 Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{s.setting}</span>
                <span className="text-gray-500">{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">⚠️ Safety Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}