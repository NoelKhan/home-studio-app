'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MilkyWayPage() {
  const settings = [
    { setting: 'Aperture', value: 'f/1.4 - f/2.8 (widest)' },
    { setting: 'ISO', value: '3200-6400' },
    { setting: 'Shutter', value: '500 rule ÷ focal length' },
    { setting: 'Focus', value: 'Manual, infinity' },
    { setting: 'White Balance', value: '3500-4500K' }
  ];

  const planning = [
    { factor: 'Moon Phase', ideal: 'New moon ± 5 days' },
    { factor: 'Season', ideal: 'Mar-Oct (Northern)' },
    { factor: 'Time', ideal: 'Astronomical twilight to dawn' },
    { factor: 'Location', ideal: 'Bortle 4 or darker' },
    { factor: 'Weather', ideal: 'Clear, low humidity' }
  ];

  const apps = [
    { app: 'PhotoPills', use: 'Planning, AR view' },
    { app: 'Stellarium', use: 'Star positions' },
    { app: 'Clear Outside', use: 'Weather/clouds' },
    { app: 'Light Pollution Map', use: 'Dark sky finder' }
  ];

  const tips = [
    'Scout location during day',
    'Arrive early to set up',
    'Use red headlamp',
    'Shoot RAW always',
    'Include foreground interest',
    'Take multiple exposures to stack',
    'Bring extra batteries (cold)',
    'Check galactic center position'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌌 Milky Way Photography</h1>
        <p className="text-gray-400 mb-8">Capture our galaxy in all its glory</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">⚙️ Camera Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{s.setting}</span>
                <span className="text-yellow-400">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📅 Planning Factors</h2>
            {planning.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{p.factor}</span>
                <span className="text-green-400">{p.ideal}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📱 Useful Apps</h2>
            {apps.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{a.app}</span>
                <span className="text-gray-400">{a.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Milky Way Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}