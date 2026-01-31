'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ColdWeatherPage() {
  const challenges = [
    { challenge: 'Battery drain', at: 'Below 32°F/0°C' },
    { challenge: 'LCD slow', at: 'Below 14°F/-10°C' },
    { challenge: 'Condensation', at: 'Warm→cold transition' },
    { challenge: 'Frostbite risk', at: 'Metal on skin!' }
  ];

  const gear = [
    { item: 'Extra batteries', tip: 'Keep warm in pocket' },
    { item: 'Hand warmers', tip: 'Near batteries' },
    { item: 'Rain cover', tip: 'Snow protection' },
    { item: 'Gaffer tape', tip: 'On metal parts' }
  ];

  const tips = [
    'Warm batteries in pocket',
    'Bag before entering warm',
    'Let acclimatize slowly',
    'Don\'t breathe on lens',
    'Tape metal parts',
    'Keep spare batteries warm',
    'Check EVF vs LCD',
    'Zip-lock bag method'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">❄️ Cold Weather</h1>
        <p className="text-gray-400 mb-8">Winter photography tips</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">⚠️ Challenges</h2>
            {challenges.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{c.challenge}</span>
                <span className="text-gray-400">{c.at}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🎒 Gear</h2>
            {gear.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{g.item}</span>
                <span className="text-gray-400">{g.tip}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Cold Weather Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}