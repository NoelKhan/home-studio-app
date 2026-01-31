'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TravelKitPage() {
  const essentials = [
    { item: 'Camera Body', note: 'Carry-on only' },
    { item: 'Versatile Zoom', note: '24-70mm or similar' },
    { item: 'Prime Lens', note: '35mm or 50mm' },
    { item: 'Extra Batteries', note: '3+ for long trips' },
    { item: 'Memory Cards', note: 'More than you think' },
    { item: 'Portable Drive', note: 'Backup on location' },
    { item: 'Charger', note: 'With adapter for destination' },
    { item: 'Cleaning Kit', note: 'Compact version' }
  ];

  const airTravel = [
    { tip: 'Cameras in carry-on only' },
    { tip: 'Remove batteries from checked gear' },
    { tip: 'Bring proof of ownership' },
    { tip: 'Declare valuable equipment' },
    { tip: 'Get travel insurance' }
  ];

  const packingTips = [
    'Use padded inserts for protection',
    'Distribute weight in carry-on',
    'Keep essential gear accessible',
    'Bring universal power adapter',
    'Pack rain protection',
    'Consider renting at destination'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">✈️ Travel Kit</h1>
        <p className="text-gray-400 mb-8">Pack smart for photography trips</p>

        <h2 className="text-2xl font-bold mb-4">📦 Travel Essentials</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {essentials.map((e, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{e.item}</h3>
              <p className="text-sm text-gray-400">{e.note}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">✈️ Air Travel Tips</h2>
            {airTravel.map((a, i) => (
              <div key={i} className="flex gap-2 text-sm mb-2">
                <span className="text-blue-400">•</span>{a.tip}
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Packing Tips</h2>
            {packingTips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}