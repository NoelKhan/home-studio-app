'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PrintSellingPage() {
  const labs = [
    { lab: 'WHCC', type: 'Pro quality' },
    { lab: 'Bay Photo', type: 'Fine art' },
    { lab: 'Printique', type: 'Albums, prints' },
    { lab: 'Miller\'s', type: 'Pro variety' }
  ];

  const products = [
    { product: 'Prints', margin: '50-100%' },
    { product: 'Canvas', margin: '100-200%' },
    { product: 'Metal prints', margin: '100-200%' },
    { product: 'Albums', margin: '150-300%' }
  ];

  const tips = [
    'Quality labs only',
    'Markup 2.5-3x cost',
    'Offer wall art packages',
    'Sample products help sell',
    'IPS (in-person sales)',
    'Create product guides',
    'Calibrate monitor',
    'Soft proof before ordering'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🖨️ Print Selling</h1>
        <p className="text-gray-400 mb-8">Sell tangible art</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">🏭 Pro Labs</h2>
            {labs.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{l.lab}</span>
                <span className="text-gray-400">{l.type}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">💰 Products</h2>
            {products.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{p.product}</span>
                <span className="text-gray-400">Margin: {p.margin}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-rose-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Print Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}