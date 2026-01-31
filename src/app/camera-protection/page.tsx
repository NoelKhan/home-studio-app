'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CameraProtectionPage() {
  const protection = [
    { item: 'Camera bag', protects: 'Transport' },
    { item: 'Rain cover', protects: 'Weather' },
    { item: 'Lens caps', protects: 'Front element' },
    { item: 'Body cap', protects: 'Sensor mount' }
  ];

  const cases = [
    { type: 'Soft pouches', best: 'Quick access' },
    { type: 'Hard cases', best: 'Air travel' },
    { type: 'Wraps', best: 'Flexible' },
    { type: 'Inserts', best: 'Any bag' }
  ];

  const tips = [
    'Always use lens caps',
    'Rear caps matter too',
    'Rain covers for weather',
    'Pelican for extreme',
    'Silica gel for humidity',
    'Insurance for theft',
    'Padded dividers help',
    'Don\'t over-stuff bags'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🛡️ Camera Protection</h1>
        <p className="text-gray-400 mb-8">Keep gear safe</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🔒 Protection</h2>
            {protection.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{p.item}</span>
                <span className="text-gray-400">{p.protects}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">💼 Cases</h2>
            {cases.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{c.type}</span>
                <span className="text-gray-400">{c.best}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Protection Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}