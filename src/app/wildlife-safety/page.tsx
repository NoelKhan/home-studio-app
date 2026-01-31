'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WildlifeSafetyPage() {
  const dangers = [
    { danger: 'Large predators', precaution: 'Distance, guides' },
    { danger: 'Venomous species', precaution: 'ID knowledge, care' },
    { danger: 'Terrain', precaution: 'Proper footwear' },
    { danger: 'Weather', precaution: 'Preparation, shelter' },
    { danger: 'Getting lost', precaution: 'GPS, communication' }
  ];

  const gear = [
    { item: 'First aid kit', purpose: 'Emergency care' },
    { item: 'Communication', purpose: 'Phone, radio, PLB' },
    { item: 'Navigation', purpose: 'GPS, maps, compass' },
    { item: 'Water/food', purpose: 'Hydration, energy' },
    { item: 'Emergency shelter', purpose: 'Weather protection' }
  ];

  const tips = [
    'Know your environment',
    'Tell someone your plans',
    'Carry communication',
    'Respect dangerous animals',
    'Maintain safe distance',
    'Know local hazards',
    'Weather awareness',
    'Never take risks for photos'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚠️ Wildlife Safety</h1>
        <p className="text-gray-400 mb-8">Stay safe outdoors</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">⚠️ Hazards</h2>
            {dangers.map((d, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{d.danger}</span>
                <span className="text-gray-500">{d.precaution}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">🎒 Safety Gear</h2>
            {gear.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{g.item}</span>
                <span className="text-gray-500">{g.purpose}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Safety Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}