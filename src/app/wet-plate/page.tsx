'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WetPlatePage() {
  const process = [
    { step: 'Clean plate', detail: 'Glass or metal, spotless' },
    { step: 'Pour collodion', detail: 'Even coating, flow' },
    { step: 'Sensitize', detail: 'Silver nitrate bath' },
    { step: 'Expose while wet', detail: 'Minutes, not seconds' },
    { step: 'Develop immediately', detail: 'Before plate dries' }
  ];

  const equipment = [
    { item: 'Large format camera', purpose: '4x5 or larger' },
    { item: 'Dark tent/box', purpose: 'Portable darkroom' },
    { item: 'Chemistry', purpose: 'Collodion, silver nitrate' },
    { item: 'Plates', purpose: 'Glass or aluminum' },
    { item: 'Safety gear', purpose: 'Gloves, ventilation' }
  ];

  const tips = [
    'Learn from a master',
    'Safety first always',
    'Work while wet',
    'Temperature matters',
    'Practice flow',
    'Good ventilation essential',
    'Archive properly',
    'Patience required'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🪞 Wet Plate Collodion</h1>
        <p className="text-gray-400 mb-8">Historic process</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📋 Process Steps</h2>
            {process.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{p.step}</span>
                <span className="text-gray-500">{p.detail}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">🔧 Equipment</h2>
            {equipment.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{e.item}</span>
                <span className="text-gray-500">{e.purpose}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Wet Plate Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}