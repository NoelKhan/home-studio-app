'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SportsPhotographyPage() {
  const settings = [
    { setting: 'Shutter speed', value: '1/500s - 1/2000s+' },
    { setting: 'Aperture', value: 'f/2.8-4 for separation' },
    { setting: 'ISO', value: 'Auto, up to 6400+' },
    { setting: 'Focus mode', value: 'Continuous AF' },
    { setting: 'Drive mode', value: 'High-speed burst' }
  ];

  const gear = [
    { item: 'Telephoto zoom', spec: '70-200mm f/2.8' },
    { item: 'Super telephoto', spec: '100-400mm, 150-600mm' },
    { item: 'Fast prime', spec: '300mm, 400mm f/2.8' },
    { item: 'Monopod', spec: 'Support for long lenses' },
    { item: 'Second body', spec: 'Different focal length' }
  ];

  const tips = [
    'Know the sport',
    'Anticipate action',
    'Pre-focus key zones',
    'Shoot at peak action',
    'Capture emotion',
    'Tell the story',
    'Fast cards essential',
    'Location matters'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏃 Sports Photography</h1>
        <p className="text-gray-400 mb-8">Capture the action</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">⚙️ Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{s.setting}</span>
                <span className="text-gray-500">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📷 Gear</h2>
            {gear.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{g.item}</span>
                <span className="text-gray-500">{g.spec}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Sports Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}