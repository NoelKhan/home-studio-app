'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DroneBasicsPage() {
  const shotTypes = [
    { shot: 'Reveal', desc: 'Rise over obstacle to reveal scene' },
    { shot: 'Orbit', desc: 'Circle around subject' },
    { shot: 'Tracking', desc: 'Follow moving subject' },
    { shot: 'Bird\'s Eye', desc: 'Straight down view' },
    { shot: 'Pullback', desc: 'Rise while moving backward' }
  ];

  const regulations = [
    { rule: 'Registration', note: 'Required for drones over 250g' },
    { rule: 'Altitude', note: 'Usually 400ft/120m max' },
    { rule: 'Line of Sight', note: 'Keep drone visible' },
    { rule: 'No-Fly Zones', note: 'Airports, government buildings' },
    { rule: 'Privacy', note: 'Respect others\' privacy' }
  ];

  const tips = [
    'Check weather and wind conditions',
    'Always pre-flight check battery',
    'Scout location beforehand',
    'Fly with ND filters for video',
    'Keep spare batteries charged',
    'Get proper insurance',
    'Practice in open areas first',
    'Know local regulations'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🚁 Drone Basics</h1>
        <p className="text-gray-400 mb-8">Aerial photography fundamentals</p>

        <h2 className="text-2xl font-bold mb-4">🎬 Common Shots</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {shotTypes.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{s.shot}</h3>
              <p className="text-sm text-gray-400">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚠️ Regulations</h2>
            {regulations.map((r, i) => (
              <div key={i} className="mb-3">
                <span className="text-yellow-400 font-semibold">{r.rule}</span>
                <p className="text-sm text-gray-400">{r.note}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Drone Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}