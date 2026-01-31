'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AfricaPhotographyPage() {
  const destinations = [
    { place: 'Kenya/Tanzania', highlight: 'Safari wildlife' },
    { place: 'Namibia', highlight: 'Dunes, deserts' },
    { place: 'Morocco', highlight: 'Medinas, desert' },
    { place: 'South Africa', highlight: 'Diverse landscapes' }
  ];

  const considerations = [
    { aspect: 'Safari', note: 'Bean bag for lens support' },
    { aspect: 'Dust', note: 'Protect gear constantly' },
    { aspect: 'Wildlife', note: 'Stay in vehicle' },
    { aspect: 'People', note: 'Ask before photographing' }
  ];

  const tips = [
    'Book safari vehicles early',
    'Bring long telephoto',
    'Dust protection essential',
    'Golden hours are prime',
    'Patience with wildlife',
    'Tip guides appropriately',
    'Capture local culture',
    'Multiple memory cards'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🦁 Africa Photography</h1>
        <p className="text-gray-400 mb-8">Wildlife and landscapes</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📍 Top Destinations</h2>
            {destinations.map((d, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{d.place}</span>
                <span className="text-gray-400">{d.highlight}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📋 Considerations</h2>
            {considerations.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{c.aspect}</span>
                <span className="text-gray-400">{c.note}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Africa Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}