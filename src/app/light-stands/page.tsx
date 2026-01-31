'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LightStandsPage() {
  const types = [
    { type: 'Compact stands', height: '6-7 ft' },
    { type: 'Heavy duty', height: '9-13 ft' },
    { type: 'C-stands', height: '10+ ft, arm' },
    { type: 'Boom stands', height: 'Overhead reach' },
    { type: 'Background stands', height: 'Crossbar support' }
  ];

  const features = [
    { feature: 'Load capacity', check: '2-3x light weight' },
    { feature: 'Collapsed size', check: 'Transport fit' },
    { feature: 'Leg type', check: 'Air cushion best' },
    { feature: 'Material', check: 'Steel vs aluminum' },
    { feature: 'Locking mechanism', check: 'Knobs vs levers' }
  ];

  const tips = [
    'Sandbag everything',
    'C-stands for heavy mods',
    'Air cushioned safest',
    'Check load ratings',
    'Boom needs counterweight',
    'Quality saves gear',
    'Multiple heights useful',
    'Sturdy > lightweight'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎪 Light Stands</h1>
        <p className="text-gray-400 mb-8">Supporting your lights</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📋 Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{t.type}</span>
                <span className="text-gray-500">{t.height}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">🔍 Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{f.feature}</span>
                <span className="text-gray-500">{f.check}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Stand Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}