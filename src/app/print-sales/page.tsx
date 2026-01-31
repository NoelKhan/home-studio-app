'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PrintSalesPage() {
  const options = [
    { option: 'Self-fulfill', pros: 'Control, higher margin' },
    { option: 'Print on demand', pros: 'No inventory, automated' },
    { option: 'Lab partnership', pros: 'Quality, shipping handled' },
    { option: 'Local printing', pros: 'Personal service' }
  ];

  const products = [
    { product: 'Wall art', margin: 'High margin' },
    { product: 'Photo books', margin: 'Value-added' },
    { product: 'Canvas wraps', margin: 'Popular gift' },
    { product: 'Acrylic prints', margin: 'Premium option' }
  ];

  const tips = [
    'Quality paper matters',
    'Offer multiple sizes',
    'Price for profit',
    'Show print examples',
    'Offer framing options',
    'Handle packaging well',
    'Include certificates',
    'Limit editions sell'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🖼️ Print Sales</h1>
        <p className="text-gray-400 mb-8">Sell physical prints</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">🏭 Fulfillment Options</h2>
            {options.map((o, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{o.option}</span>
                <span className="text-gray-400">{o.pros}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📦 Products</h2>
            {products.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{p.product}</span>
                <span className="text-gray-400">{p.margin}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Print Sales Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-rose-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}