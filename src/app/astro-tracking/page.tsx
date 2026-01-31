'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AstroTrackingPage() {
  const trackers = [
    { tracker: 'Star Adventurer', capacity: '11 lbs' },
    { tracker: 'iOptron SkyGuider', capacity: '11 lbs' },
    { tracker: 'Move Shoot Move', capacity: '6.6 lbs' },
    { tracker: 'SkyWatcher Star Ad 2i', capacity: '11 lbs' }
  ];

  const settings = [
    { target: 'Wide Milky Way', exposure: '2-4 min' },
    { target: 'Telephoto nebulae', exposure: '3-5 min' },
    { target: 'Star clusters', exposure: '1-3 min' },
    { target: 'Andromeda', exposure: '2-4 min' }
  ];

  const tips = [
    'Polar align carefully',
    'Use polar scope',
    'Balance your rig',
    '500 rule still applies',
    'Stack many exposures',
    'Dithering reduces noise',
    'Dark frames help',
    'Track through clouds? No'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⭐ Astro Tracking</h1>
        <p className="text-gray-400 mb-8">Follow the stars</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">🔭 Trackers</h2>
            {trackers.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{t.tracker}</span>
                <span className="text-gray-400">{t.capacity}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">⚙️ Exposures</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{s.target}</span>
                <span className="text-gray-400">{s.exposure}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Tracking Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-indigo-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}