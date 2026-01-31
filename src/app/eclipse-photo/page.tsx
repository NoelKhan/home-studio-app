'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function EclipsePhotoPage() {
  const types = [
    { type: 'Total solar', gear: 'Solar filter + telephoto' },
    { type: 'Partial solar', gear: 'Solar filter essential' },
    { type: 'Annular solar', gear: 'Solar filter, telephoto' },
    { type: 'Total lunar', gear: 'Long lens, no filter' },
    { type: 'Partial lunar', gear: 'Telephoto lens' }
  ];

  const safety = [
    { rule: 'Solar filter always', why: 'Eye and sensor protection' },
    { rule: 'Remove only at totality', why: 'Brief window only' },
    { rule: 'ISO certified filter', why: 'Must meet standards' },
    { rule: 'Test equipment first', why: 'No second chances' },
    { rule: 'Have backup', why: 'Redundancy essential' }
  ];

  const tips = [
    'Practice beforehand',
    'Scout location early',
    'Multiple exposures',
    'Capture diamond ring',
    'Include foreground',
    'Document sequence',
    'Enjoy the moment too',
    'Time-lapse composite'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌑 Eclipse Photography</h1>
        <p className="text-gray-400 mb-8">Solar and lunar events</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">🌒 Eclipse Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{t.type}</span>
                <span className="text-gray-500">{t.gear}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">⚠️ Safety</h2>
            {safety.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{s.rule}</span>
                <span className="text-gray-500">{s.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Eclipse Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}