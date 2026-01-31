'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TetheringTipsPage() {
  const software = [
    { app: 'Capture One', platform: 'Mac/Win', feature: 'Industry standard' },
    { app: 'Lightroom', platform: 'Mac/Win', feature: 'Adobe ecosystem' },
    { app: 'EOS Utility', platform: 'Mac/Win', feature: 'Canon cameras' },
    { app: 'Camera Control Pro', platform: 'Mac/Win', feature: 'Nikon cameras' },
    { app: 'Smart Shooter', platform: 'Mac/Win', feature: 'Multi-brand' }
  ];

  const gear = [
    { item: 'Tether cable', spec: 'USB-C or Mini-B' },
    { item: 'Cable lock', spec: 'JerkStopper or similar' },
    { item: 'Tether table', spec: 'Cable management' },
    { item: 'Long cable', spec: '15-30 feet' },
    { item: 'USB hub', spec: 'Powered if needed' }
  ];

  const tips = [
    'Use quality tether cables',
    'Secure cable to camera',
    'Keep cable out of way',
    'Position monitor for client view',
    'Set up destination folder',
    'Use cable support system',
    'Have backup cable ready',
    'Test before client arrives'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔗 Tethering Tips</h1>
        <p className="text-gray-400 mb-8">Shoot direct to computer</p>

        <h2 className="text-2xl font-bold mb-4">💻 Tethering Software</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {software.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-orange-400">{s.app}</h3>
              <p className="text-sm text-gray-400">{s.platform}</p>
              <p className="text-xs text-cyan-400">{s.feature}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🔧 Tether Gear</h2>
            {gear.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{g.item}</span>
                <span className="text-gray-400">{g.spec}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Tethering Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}