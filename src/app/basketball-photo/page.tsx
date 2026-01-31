'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BasketballPhotoPage() {
  const actions = [
    { action: 'Dunks/layups', position: 'Under basket' },
    { action: 'Jump shots', position: 'Baseline or corner' },
    { action: 'Fast breaks', position: 'Sideline half court' },
    { action: 'Defense blocks', position: 'Near rim' },
    { action: 'Celebrations', position: 'Bench area' }
  ];

  const settings = [
    { setting: 'Shutter', value: '1/800s+' },
    { setting: 'Aperture', value: 'f/2.8' },
    { setting: 'ISO', value: '3200-6400' },
    { setting: 'Focus', value: 'Continuous' },
    { setting: 'Burst', value: 'Max speed' }
  ];

  const tips = [
    'Know play patterns',
    'Pre-focus on rim area',
    'Faces show emotion',
    'Ball in frame helps',
    'Arena lighting varies',
    'Test settings early',
    'Capture team dynamics',
    'Timeout moments'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏀 Basketball Photography</h1>
        <p className="text-gray-400 mb-8">Fast-paced court action</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">🏀 Key Actions</h2>
            {actions.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{a.action}</span>
                <span className="text-gray-500">{a.position}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">⚙️ Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{s.setting}</span>
                <span className="text-gray-500">{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Basketball Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}