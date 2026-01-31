'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LicensingImagesPage() {
  const types = [
    { type: 'Royalty-free (RF)', desc: 'One-time fee, broad use', common: 'Stock, commercial' },
    { type: 'Rights-managed (RM)', desc: 'Per-use licensing', common: 'Editorial, exclusive' },
    { type: 'Editorial only', desc: 'News, education use', common: 'No model release' },
    { type: 'Commercial', desc: 'Advertising, products', common: 'Full releases needed' },
    { type: 'Exclusive', desc: 'Sole use rights', common: 'Premium pricing' }
  ];

  const factors = [
    { factor: 'Usage type', affects: 'Editorial vs commercial' },
    { factor: 'Distribution', affects: 'Print run, reach' },
    { factor: 'Duration', affects: '1 year, perpetual' },
    { factor: 'Exclusivity', affects: 'Sole use premium' },
    { factor: 'Territory', affects: 'Local, national, global' },
    { factor: 'Size/placement', affects: 'Cover vs inside' }
  ];

  const tips = [
    'Understand license terms',
    'Register copyright',
    'Watermark previews',
    'Document all usage',
    'Negotiate based on value',
    'Use licensing calculators',
    'Written agreements always',
    'Track where images used'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📜 Licensing Images</h1>
        <p className="text-gray-400 mb-8">Understand usage rights</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">📋 License Types</h2>
            {types.map((t, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-indigo-400">{t.type}</div>
                <div className="text-gray-500">{t.desc} • {t.common}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">💰 Pricing Factors</h2>
            {factors.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{f.factor}</span>
                <span className="text-gray-500">{f.affects}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Licensing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-indigo-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}