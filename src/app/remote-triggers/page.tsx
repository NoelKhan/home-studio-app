'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function RemoteTriggersPage() {
  const triggerTypes = [
    { type: 'Wired Remote', pros: 'Reliable, no batteries', cons: 'Limited range', use: 'Studio, tripod' },
    { type: 'Wireless IR', pros: 'Simple, cheap', cons: 'Line of sight needed', use: 'Selfies, groups' },
    { type: 'Wireless RF', pros: 'Long range, no LOS', cons: 'Needs batteries', use: 'Wildlife, studio' },
    { type: 'Smartphone App', pros: 'Live view, settings', cons: 'Battery drain', use: 'Remote shooting' },
    { type: 'Intervalometer', pros: 'Timed sequences', cons: 'More complex', use: 'Time-lapse, astro' }
  ];

  const features = [
    { feature: 'Half-Press', use: 'Focus lock' },
    { feature: 'Bulb Mode', use: 'Long exposures' },
    { feature: 'Interval Timer', use: 'Time-lapse' },
    { feature: 'Delay Timer', use: 'Reduce vibration' },
    { feature: 'HDR Bracketing', use: 'Exposure series' }
  ];

  const tips = [
    'Always carry spare batteries',
    'Test before critical shoots',
    'Use 2-second delay for stability',
    'Wired is most reliable backup',
    'Check camera compatibility',
    'Bulb mode for long exposures'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📡 Remote Triggers</h1>
        <p className="text-gray-400 mb-8">Fire your camera without touching it</p>

        <h2 className="text-2xl font-bold mb-4">🔧 Trigger Types</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {triggerTypes.map((t, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{t.type}</h3>
              <p className="text-sm text-green-400">+ {t.pros}</p>
              <p className="text-xs text-red-400">- {t.cons}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚙️ Key Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{f.feature}</span>
                <span className="text-gray-400">{f.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Remote Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}