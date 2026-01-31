'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BatteryGuidePage() {
  const types = [
    { type: 'OEM batteries', pro: 'Reliable, warranty safe' },
    { type: 'Third-party', pro: 'Cheaper, vary quality' },
    { type: 'Battery grip', pro: 'Extended shooting' },
    { type: 'USB-C charging', pro: 'Modern convenience' },
    { type: 'Dummy battery', pro: 'AC power shooting' }
  ];

  const care = [
    { tip: 'Store at 40-60%', why: 'Long-term health' },
    { tip: 'Avoid extreme temps', why: 'Capacity loss' },
    { tip: 'Cycle occasionally', why: 'Prevent memory' },
    { tip: 'Replace every 2-3yr', why: 'Capacity decline' },
    { tip: 'Label with date', why: 'Track age' }
  ];

  const tips = [
    'Always have spares',
    'OEM for critical work',
    'Charge night before',
    'Cold reduces capacity',
    'Track shot counts',
    'Grip for portraits',
    'Quality third-party ok',
    'Dispose properly'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔋 Battery Guide</h1>
        <p className="text-gray-400 mb-8">Powering your photography</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-lime-400">🔋 Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-lime-400">{t.type}</span>
                <span className="text-gray-500">{t.pro}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🛠️ Battery Care</h2>
            {care.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{c.tip}</span>
                <span className="text-gray-500">{c.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-lime-900/50 to-green-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Battery Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-lime-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}