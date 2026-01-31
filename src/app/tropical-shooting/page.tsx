'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TropicalShootingPage() {
  const challenges = [
    { challenge: 'High humidity', effect: 'Condensation, fungus' },
    { challenge: 'Heat', effect: 'Battery drain' },
    { challenge: 'Salt air', effect: 'Corrosion' },
    { challenge: 'Rain', effect: 'Water damage' }
  ];

  const protection = [
    { item: 'Silica gel packs', prevents: 'Fungus' },
    { item: 'Dry cabinet', prevents: 'Humidity damage' },
    { item: 'Rain covers', prevents: 'Water ingress' },
    { item: 'UV filter', prevents: 'Salt spray' }
  ];

  const tips = [
    'Acclimatize gear slowly',
    'Keep in dry bag',
    'Change lenses indoors',
    'Wipe down after beach',
    'Store with silica gel',
    'Check for fungus monthly',
    'Use UV/clear filter',
    'Extra batteries needed'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌴 Tropical Shooting</h1>
        <p className="text-gray-400 mb-8">Hot and humid conditions</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">⚠️ Challenges</h2>
            {challenges.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{c.challenge}</span>
                <span className="text-gray-400">{c.effect}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🛡️ Protection</h2>
            {protection.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{p.item}</span>
                <span className="text-gray-400">{p.prevents}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Tropical Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}