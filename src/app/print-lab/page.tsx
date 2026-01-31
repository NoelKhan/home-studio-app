'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PrintLabPage() {
  const labs = [
    { lab: 'Bay Photo', type: 'Pro', specialty: 'Quality albums' },
    { lab: 'Miller\'s', type: 'Pro', specialty: 'Wide products' },
    { lab: 'WHCC', type: 'Pro', specialty: 'Premium prints' },
    { lab: 'Nations Photo Lab', type: 'Pro', specialty: 'Good value' },
    { lab: 'Mpix', type: 'Consumer', specialty: 'Easy ordering' }
  ];

  const products = [
    { product: 'Prints', sizes: '4x6 to 30x40+' },
    { product: 'Canvas', sizes: '8x10 to 40x60' },
    { product: 'Metal', sizes: '8x10 to 30x40' },
    { product: 'Albums', sizes: 'Various' },
    { product: 'Cards', sizes: '4x8, 5x7' }
  ];

  const tips = [
    'Use pro labs for client work',
    'Order test prints first',
    'Calibrate your monitor',
    'Use lab ICC profiles',
    'Check turnaround times',
    'Consider white labeling',
    'Build relationship with lab',
    'Keep samples for clients'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🖨️ Print Lab</h1>
        <p className="text-gray-400 mb-8">Professional printing services</p>

        <h2 className="text-2xl font-bold mb-4">🏢 Pro Labs</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {labs.map((l, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-cyan-400">{l.lab}</h3>
              <p className="text-sm text-purple-400">{l.type}</p>
              <p className="text-xs text-gray-400">{l.specialty}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📦 Products</h2>
            {products.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{p.product}</span>
                <span className="text-gray-400">{p.sizes}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Print Lab Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}