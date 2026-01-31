'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MetalPrintPage() {
  const finishes = [
    { finish: 'High Gloss', look: 'Vibrant, reflective' },
    { finish: 'Satin', look: 'Subtle sheen' },
    { finish: 'Matte', look: 'Minimal reflection' },
    { finish: 'Sheer', look: 'Semi-transparent' }
  ];

  const mounts = [
    { mount: 'Float Mount', desc: 'Floats off wall' },
    { mount: 'Flush Mount', desc: 'Flat to wall' },
    { mount: 'Block Mount', desc: 'Thick appearance' },
    { mount: 'Frame', desc: 'Traditional look' }
  ];

  const bestFor = [
    'High contrast images',
    'Vivid color photos',
    'Modern interiors',
    'Commercial spaces',
    'Long-lasting display',
    'Wet environments'
  ];

  const tips = [
    'Colors are ultra vibrant',
    'Whites show as silver',
    'Not for soft portraits',
    'Float mount most popular',
    'Scratch resistant',
    'Easy to clean',
    'Lightweight for size',
    'Consider lighting placement'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚙️ Metal Print</h1>
        <p className="text-gray-400 mb-8">Aluminum photo prints</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">✨ Finishes</h2>
            {finishes.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{f.finish}</span>
                <span className="text-gray-400">{f.look}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🔧 Mounting</h2>
            {mounts.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{m.mount}</span>
                <span className="text-gray-400">{m.desc}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">✅ Best For</h2>
            {bestFor.map((b, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-cyan-400">•</span>{b}</div>)}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Metal Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}