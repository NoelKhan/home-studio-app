'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function RainCoverPage() {
  const types = [
    { type: 'Emergency Cover', cost: '$', protection: 'Basic' },
    { type: 'Fitted Cover', cost: '$$', protection: 'Good' },
    { type: 'Pro Rain Coat', cost: '$$$', protection: 'Full' },
    { type: 'Housing', cost: '$$$$', protection: 'Complete' }
  ];

  const features = [
    { feature: 'Lens Opening', why: 'Shoot without obstruction' },
    { feature: 'Viewfinder Access', why: 'Eye to camera' },
    { feature: 'Hand Openings', why: 'Control camera' },
    { feature: 'Tripod Mount', why: 'Stable shooting' },
    { feature: 'Strap Loops', why: 'Carry normally' }
  ];

  const tips = [
    'Always carry emergency cover',
    'Practice putting on quickly',
    'Use lens hood for extra shield',
    'Wipe drops from front element',
    'Dry gear after rain shoot',
    'Check seals on weather-sealed bodies',
    'Silica gel in bag',
    'Don\'t change lenses in rain'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌧️ Rain Cover</h1>
        <p className="text-gray-400 mb-8">Protect gear in wet conditions</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📦 Cover Types</h2>
            {types.map((t, i) => (
              <div key={i} className="mb-2">
                <span className="text-blue-400 font-semibold">{t.type}</span>
                <p className="text-xs text-gray-400">{t.cost} | Protection: {t.protection}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">✨ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{f.feature}</span>
                <span className="text-gray-400">{f.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Rain Shooting Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}