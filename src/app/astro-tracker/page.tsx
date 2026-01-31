'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AstroTrackerPage() {
  const trackerTypes = [
    { type: 'Star Tracker', capacity: '5-10 lbs', precision: 'High', cost: '$300-800' },
    { type: 'Barn Door', capacity: '2-5 lbs', precision: 'Medium', cost: 'DIY $50' },
    { type: 'EQ Mount', capacity: '10-50 lbs', precision: 'Very high', cost: '$500-2000+' },
    { type: 'Smart Tracker', capacity: '5-15 lbs', precision: 'High', cost: '$400-1000' }
  ];

  const setup = [
    { step: '1', action: 'Level the tracker base' },
    { step: '2', action: 'Point at Polaris (North Star)' },
    { step: '3', action: 'Fine-tune polar alignment' },
    { step: '4', action: 'Balance camera/lens' },
    { step: '5', action: 'Start tracking' }
  ];

  const tips = [
    'Accurate polar alignment is critical',
    'Use heavier counterweight if needed',
    'Start with shorter focal lengths',
    'Check alignment every 30-60 min',
    'Use apps to find Polaris',
    'Practice setup before shoot night',
    'Bring extra batteries (cold drains them)'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔭 Astro Tracker</h1>
        <p className="text-gray-400 mb-8">Track stars for longer exposures</p>

        <h2 className="text-2xl font-bold mb-4">🔧 Tracker Types</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {trackerTypes.map((t, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{t.type}</h3>
              <p className="text-sm text-cyan-400">Capacity: {t.capacity}</p>
              <p className="text-xs text-gray-400">{t.precision} precision | {t.cost}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📋 Setup Steps</h2>
            {setup.map((s, i) => (
              <div key={i} className="flex gap-3 text-sm mb-2">
                <span className="text-purple-400 font-bold">{s.step}</span>
                <span className="text-gray-400">{s.action}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Tracking Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}