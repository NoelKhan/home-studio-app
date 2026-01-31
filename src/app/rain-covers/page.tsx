'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function RainCoversPage() {
  const options = [
    { option: 'Dedicated rain cover', protection: 'Best' },
    { option: 'Rain sleeve', protection: 'Good' },
    { option: 'Plastic bag', protection: 'Emergency' },
    { option: 'Shower cap', protection: 'Quick fix' }
  ];

  const brands = [
    { name: 'Think Tank', product: 'Emergency Rain Cover' },
    { name: 'Peak Design', product: 'Shell Rain Cover' },
    { name: 'Ruggard', product: 'Rain Covers' },
    { name: 'OP/TECH', product: 'Rainsleeve' }
  ];

  const tips = [
    'Keep in bag always',
    'Practice putting on dry',
    'Consider lens length',
    'Flash-accessible versions',
    'Dry camera before storing',
    'Seal around lens hood',
    'Check viewfinder access',
    'Wipe rain off periodically'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌧️ Rain Covers</h1>
        <p className="text-gray-400 mb-8">Shoot in any weather</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">☔ Options</h2>
            {options.map((o, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{o.option}</span>
                <span className="text-gray-400">{o.protection}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🏷️ Popular Options</h2>
            {brands.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{b.name}</span>
                <span className="text-gray-400">{b.product}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Rain Protection Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}