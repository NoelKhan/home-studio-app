'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SportsSettingsPage() {
  const outdoor = [
    { condition: 'Sunny day', settings: '1/2000s, f/4, ISO 400' },
    { condition: 'Overcast', settings: '1/1000s, f/2.8, ISO 800' },
    { condition: 'Evening', settings: '1/500s, f/2.8, ISO 3200' },
    { condition: 'Night lights', settings: '1/500s, f/2.8, ISO 6400+' },
    { condition: 'Indoor gym', settings: '1/500s, f/2.8, ISO 3200+' }
  ];

  const modes = [
    { mode: 'Shutter priority', when: 'Freezing action' },
    { mode: 'Manual', when: 'Consistent light' },
    { mode: 'Auto ISO', when: 'Variable conditions' },
    { mode: 'Continuous AF', when: 'All sports' },
    { mode: 'High-speed burst', when: 'Peak moments' }
  ];

  const tips = [
    'Shutter speed is king',
    'Fast glass helps',
    'Auto ISO saves time',
    'Check histogram',
    'Underexpose slightly',
    'Shoot RAW',
    'Test before game',
    'Know your limits'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚙️ Sports Settings</h1>
        <p className="text-gray-400 mb-8">Camera configuration</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">☀️ By Condition</h2>
            {outdoor.map((o, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{o.condition}</span>
                <span className="text-gray-500">{o.settings}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📋 Modes</h2>
            {modes.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{m.mode}</span>
                <span className="text-gray-500">{m.when}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-teal-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Settings Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-teal-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}