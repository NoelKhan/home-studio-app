'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CommercialCareerPage() {
  const sectors = [
    { sector: 'Advertising', clients: 'Brands, agencies' },
    { sector: 'Product photography', clients: 'E-commerce, catalog' },
    { sector: 'Corporate', clients: 'Headshots, events' },
    { sector: 'Food/Beverage', clients: 'Restaurants, brands' },
    { sector: 'Architecture', clients: 'Real estate, design' }
  ];

  const rates = [
    { type: 'Day rate', range: '$500-5000+' },
    { type: 'Half day', range: '$300-2500' },
    { type: 'Usage fees', range: 'Varies widely' },
    { type: 'Licensing', range: 'Per use basis' },
    { type: 'Retainer', range: 'Monthly clients' }
  ];

  const tips = [
    'Understand client needs',
    'Deliver on brief',
    'Quote professionally',
    'Include usage terms',
    'Build client relationships',
    'Specialize for value',
    'Meet every deadline',
    'Business skills crucial'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💰 Commercial Career</h1>
        <p className="text-gray-400 mb-8">Photography for business clients</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">🏭 Sectors</h2>
            {sectors.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{s.sector}</span>
                <span className="text-gray-500">{s.clients}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">💵 Rate Structures</h2>
            {rates.map((r, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{r.type}</span>
                <span className="text-gray-500">{r.range}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Commercial Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}