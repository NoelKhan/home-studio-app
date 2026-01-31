'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TravelAppsPage() {
  const essential = [
    { app: 'PhotoPills', use: 'Sun/moon planning' },
    { app: 'Google Maps', use: 'Offline navigation' },
    { app: 'Weather Pro', use: 'Forecasts' },
    { app: 'Snapseed', use: 'Mobile editing' }
  ];

  const planning = [
    { app: 'The Photographer\'s Ephemeris', use: 'Light direction' },
    { app: 'Sun Surveyor', use: 'AR sun tracking' },
    { app: 'Windy', use: 'Weather patterns' },
    { app: 'Stellarium', use: 'Star positions' }
  ];

  const tips = [
    'Download offline maps',
    'Save locations beforehand',
    'Set sun/moon alerts',
    'Backup to cloud daily',
    'Use airplane mode to save battery',
    'Carry power bank',
    'Learn apps before trip',
    'Screenshot key info'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📱 Travel Apps</h1>
        <p className="text-gray-400 mb-8">Essential mobile tools</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">⭐ Must-Have Apps</h2>
            {essential.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{e.app}</span>
                <span className="text-gray-400">{e.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">🗓️ Planning Apps</h2>
            {planning.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{p.app}</span>
                <span className="text-gray-400">{p.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 App Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}