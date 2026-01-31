'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BatteryCarePage() {
  const bestPractices = [
    { practice: 'Partial discharge OK', myth: 'Full drain needed' },
    { practice: 'Store at 40-60%', myth: 'Store at 100%' },
    { practice: 'Avoid extreme temps', myth: 'Cold is fine' },
    { practice: 'Use regularly', myth: 'Saving extends life' }
  ];

  const storage = [
    { condition: 'Temperature', ideal: '50-77°F (10-25°C)' },
    { condition: 'Humidity', ideal: 'Low-moderate' },
    { condition: 'Charge level', ideal: '40-60%' },
    { condition: 'Check every', ideal: '3-6 months' }
  ];

  const tips = [
    'Use original batteries',
    'Carry spares always',
    'Keep contacts clean',
    'Avoid full discharge',
    'Remove for long storage',
    'Replace after 2-3 years',
    'Cold drains faster',
    'Warm before use in cold'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔋 Battery Care</h1>
        <p className="text-gray-400 mb-8">Maximize battery life</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">✅ Best Practices</h2>
            {bestPractices.map((b, i) => (
              <div key={i} className="mb-2 text-sm">
                <span className="text-green-400">✓ {b.practice}</span>
                <p className="text-xs text-gray-400">Myth: {b.myth}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">📦 Storage</h2>
            {storage.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{s.condition}</span>
                <span className="text-gray-400">{s.ideal}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Battery Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}