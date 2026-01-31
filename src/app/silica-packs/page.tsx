'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SilicaPacksPage() {
  const usage = [
    { location: 'Camera bag', amount: '2-4 packs' },
    { location: 'Dry cabinet', amount: 'Humidity control' },
    { location: 'Storage container', amount: '1-2 packs' },
    { location: 'Lens cases', amount: '1 small pack' }
  ];

  const types = [
    { type: 'Silica gel', reusable: 'Yes, heat dry' },
    { type: 'Indicating gel', reusable: 'Color changes' },
    { type: 'Rechargeable pack', reusable: 'Built-in indicator' },
    { type: 'Dehumidifier', reusable: 'Electric option' }
  ];

  const tips = [
    'Ideal humidity: 35-45%',
    'Regenerate in oven',
    'Check indicator color',
    'Replace when saturated',
    'Don\'t overcrowd',
    'Use with airtight storage',
    'More in humid climates',
    'Monitor with hygrometer'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💧 Silica Packs</h1>
        <p className="text-gray-400 mb-8">Moisture control</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">📍 Usage</h2>
            {usage.map((u, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{u.location}</span>
                <span className="text-gray-400">{u.amount}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🔮 Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{t.type}</span>
                <span className="text-gray-400">{t.reusable}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-teal-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Moisture Control Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-teal-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}