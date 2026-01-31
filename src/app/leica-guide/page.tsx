'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LeicaGuidePage() {
  const bodies = [
    { model: 'M11', tier: 'Rangefinder flagship' },
    { model: 'SL3', tier: 'Pro mirrorless' },
    { model: 'Q3', tier: 'Premium compact' },
    { model: 'CL', tier: 'Compact mirrorless' },
    { model: 'M11-P', tier: 'Stealth M' }
  ];

  const lenses = [
    { lens: 'Summilux 50mm f/1.4', use: 'Classic standard' },
    { lens: 'Summicron 35mm f/2', use: 'Reportage legend' },
    { lens: 'Noctilux 50mm f/0.95', use: 'Ultimate bokeh' },
    { lens: 'APO-Summicron 50mm f/2', use: 'Sharpest ever' },
    { lens: 'Elmarit 28mm f/2.8', use: 'Compact wide' }
  ];

  const tips = [
    'Manual focus mastery',
    'Rangefinder experience',
    'Timeless design',
    'Exceptional build',
    'Renowned color science',
    'Investment value',
    'Minimalist approach',
    'Photography first'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Leica Guide</h1>
        <p className="text-gray-400 mb-8">Leica M & SL systems</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📸 Camera Bodies</h2>
            {bodies.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{b.model}</span>
                <span className="text-gray-500">{b.tier}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">🔭 Key Lenses</h2>
            {lenses.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{l.lens}</span>
                <span className="text-gray-500">{l.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-rose-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Leica Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}