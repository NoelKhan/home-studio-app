'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SilicaGelPage() {
  const types = [
    { type: 'White/Clear', indicator: 'None', reusable: 'No' },
    { type: 'Blue', indicator: 'Blue → Pink', reusable: 'Yes' },
    { type: 'Orange', indicator: 'Orange → Green', reusable: 'Yes' },
    { type: 'Electric', indicator: 'Digital', reusable: 'Yes' }
  ];

  const usage = [
    { location: 'Camera bag', amount: '20-40g' },
    { location: 'Storage container', amount: '40-100g' },
    { location: 'Pelican case', amount: '50-100g' },
    { location: 'Lens drawer', amount: '20g each' }
  ];

  const regeneration = [
    { step: '1', action: 'Remove from container' },
    { step: '2', action: 'Spread on baking sheet' },
    { step: '3', action: 'Bake at 250°F / 120°C' },
    { step: '4', action: '1-2 hours until dry' },
    { step: '5', action: 'Cool before use' }
  ];

  const tips = [
    'Check indicator color weekly',
    'Regenerate when saturated',
    'Don\'t microwave silica',
    'Keep away from lens elements',
    'Use mesh pouches',
    'Label regeneration date',
    'Replace non-indicating types',
    'Store extra silica dry'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔷 Silica Gel</h1>
        <p className="text-gray-400 mb-8">Desiccant for moisture control</p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📦 Types</h2>
            {types.map((t, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-blue-400">{t.type}</span>
                <p className="text-xs text-gray-400">Indicator: {t.indicator}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📏 Amount</h2>
            {usage.map((u, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{u.location}</span>
                <span className="text-gray-400">{u.amount}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">♻️ Regenerate</h2>
            {regeneration.map((r, i) => (
              <div key={i} className="flex gap-2 text-sm mb-2">
                <span className="text-orange-400">{r.step}</span>
                <span className="text-gray-400">{r.action}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Silica Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}