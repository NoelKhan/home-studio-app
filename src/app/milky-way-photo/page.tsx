'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MilkyWayPhotoPage() {
  const settings = [
    { setting: 'ISO', value: '3200-6400' },
    { setting: 'Aperture', value: 'f/1.4-f/2.8 (widest)' },
    { setting: 'Shutter', value: '500÷focal length rule' },
    { setting: 'Focus', value: 'Manual at infinity' }
  ];

  const planning = [
    { factor: 'Moon phase', need: 'New moon best' },
    { factor: 'Location', need: 'Dark sky site' },
    { factor: 'Season', need: 'Summer = galactic core' },
    { factor: 'Apps', need: 'PhotoPills, Stellarium' }
  ];

  const tips = [
    'Find Bortle 3 or darker',
    'Use fastest lens you have',
    'Focus on bright star first',
    'Shoot RAW always',
    'Stack multiple exposures',
    'Include foreground interest',
    'Arrive during twilight',
    'Bring red flashlight'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌌 Milky Way Photo</h1>
        <p className="text-gray-400 mb-8">Capture the galaxy</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">⚙️ Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{s.setting}</span>
                <span className="text-gray-400">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📋 Planning</h2>
            {planning.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{p.factor}</span>
                <span className="text-gray-400">{p.need}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Milky Way Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-indigo-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}