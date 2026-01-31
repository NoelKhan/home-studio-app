'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LicensingPhotosPage() {
  const types = [
    { type: 'Rights Managed', control: 'Full control, higher fees' },
    { type: 'Royalty Free', control: 'Broader use, one-time fee' },
    { type: 'Exclusive', control: 'One buyer, premium price' },
    { type: 'Editorial', control: 'News/education use' },
    { type: 'Commercial', control: 'Advertising, products' }
  ];

  const factors = [
    { factor: 'Usage scope', affects: 'Local vs global' },
    { factor: 'Duration', affects: 'Time limited vs perpetual' },
    { factor: 'Exclusivity', affects: 'Sole rights premium' },
    { factor: 'Medium', affects: 'Print, web, broadcast' },
    { factor: 'Size', affects: 'Circulation, impressions' }
  ];

  const tips = [
    'Define usage clearly',
    'Put everything in writing',
    'Price based on use',
    'Track your licenses',
    'Enforce your rights',
    'Understand copyright law',
    'Register important work',
    'Consult professionals'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📋 Licensing Photos</h1>
        <p className="text-gray-400 mb-8">Control image use</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-fuchsia-400">📜 License Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-fuchsia-400">{t.type}</span>
                <span className="text-gray-500">{t.control}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">💰 Pricing Factors</h2>
            {factors.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{f.factor}</span>
                <span className="text-gray-500">{f.affects}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-fuchsia-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Licensing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-fuchsia-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}