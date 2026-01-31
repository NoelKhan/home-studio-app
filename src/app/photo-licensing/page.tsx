'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoLicensingPage() {
  const types = [
    { type: 'Rights Managed', feature: 'Specific use, higher fee' },
    { type: 'Royalty Free', feature: 'One-time fee, broad use' },
    { type: 'Editorial only', feature: 'News/educational' },
    { type: 'Exclusive', feature: 'One buyer only' }
  ];

  const factors = [
    { factor: 'Use type', affects: 'Editorial vs commercial' },
    { factor: 'Distribution', affects: 'Print, web, broadcast' },
    { factor: 'Territory', affects: 'Local vs worldwide' },
    { factor: 'Duration', affects: 'Time period' }
  ];

  const tips = [
    'Understand license types',
    'Price based on usage',
    'Keep usage records',
    'Watermark previews',
    'Written agreements always',
    'Consider exclusivity premium',
    'Track license expiration',
    'Know your rights'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📜 Photo Licensing</h1>
        <p className="text-gray-400 mb-8">Monetize your images</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📋 License Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{t.type}</span>
                <span className="text-gray-400">{t.feature}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">💰 Pricing Factors</h2>
            {factors.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{f.factor}</span>
                <span className="text-gray-400">{f.affects}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Licensing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}