'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PrintFulfillmentPage() {
  const options = [
    { option: 'Pro lab', quality: 'Highest, consistent' },
    { option: 'Print on demand', quality: 'Convenient, variable' },
    { option: 'In-house', quality: 'Control, investment' },
    { option: 'Local lab', quality: 'Personal service' },
    { option: 'Online labs', quality: 'Competitive pricing' }
  ];

  const products = [
    { product: 'Fine art prints', margin: 'High margin' },
    { product: 'Canvas', margin: 'Popular, good margin' },
    { product: 'Metal prints', margin: 'Premium pricing' },
    { product: 'Albums', margin: 'Package add-on' },
    { product: 'Wall art', margin: 'Upsell opportunity' }
  ];

  const tips = [
    'Color calibrate monitors',
    'Use ICC profiles',
    'Soft proof before ordering',
    'Order test prints',
    'Quality over price',
    'Build lab relationship',
    'Package shipping carefully',
    'Offer framing options'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🖨️ Print Fulfillment</h1>
        <p className="text-gray-400 mb-8">Delivering prints</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">🏭 Print Options</h2>
            {options.map((o, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{o.option}</span>
                <span className="text-gray-500">{o.quality}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">🖼️ Products</h2>
            {products.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{p.product}</span>
                <span className="text-gray-500">{p.margin}</span>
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