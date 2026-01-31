'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function HistoricBuildingsPage() {
  const types = [
    { type: 'Castles', approach: 'Scale, drama, context' },
    { type: 'Cathedrals', approach: 'Verticals, light, detail' },
    { type: 'Palaces', approach: 'Grandeur, gardens' },
    { type: 'Ruins', approach: 'Atmosphere, time' },
    { type: 'Historic homes', approach: 'Character, period detail' }
  ];

  const challenges = [
    { challenge: 'Access', solution: 'Permission, tours' },
    { challenge: 'Crowds', solution: 'Early/late visits' },
    { challenge: 'Low interior light', solution: 'Tripod, high ISO' },
    { challenge: 'Restrictions', solution: 'Know the rules' },
    { challenge: 'Modern intrusions', solution: 'Careful framing' }
  ];

  const tips = [
    'Research building history',
    'Visit off-season',
    'Arrive early',
    'Ask about tripod rules',
    'Capture details',
    'Include context',
    'Weather adds mood',
    'Return for different light'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏰 Historic Buildings</h1>
        <p className="text-gray-400 mb-8">Architectural heritage</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🏛️ Building Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{t.type}</span>
                <span className="text-gray-500">{t.approach}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">⚠️ Challenges</h2>
            {challenges.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{c.challenge}</span>
                <span className="text-gray-500">{c.solution}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Historic Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}