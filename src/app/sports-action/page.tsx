'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SportsActionPage() {
  const settings = [
    { setting: 'Shutter speed', value: '1/500-1/2000s' },
    { setting: 'Aperture', value: 'f/2.8-f/4' },
    { setting: 'ISO', value: 'Auto, max 6400' },
    { setting: 'Focus', value: 'AI Servo/AF-C' }
  ];

  const gear = [
    { gear: 'Telephoto lens', spec: '70-200mm f/2.8' },
    { gear: 'Super tele', spec: '100-400mm' },
    { gear: 'Monopod', spec: 'Quick support' },
    { gear: 'Fast cards', spec: 'UHS-II' }
  ];

  const tips = [
    'Anticipate the action',
    'Pre-focus on spot',
    'Shoot in bursts',
    'Know the sport',
    'Peak action moments',
    'Watch backgrounds',
    'Multiple angles',
    'Capture emotions'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚽ Sports Action</h1>
        <p className="text-gray-400 mb-8">Freeze the action</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">⚙️ Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{s.setting}</span>
                <span className="text-gray-400">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📷 Gear</h2>
            {gear.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{g.gear}</span>
                <span className="text-gray-400">{g.spec}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Action Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}