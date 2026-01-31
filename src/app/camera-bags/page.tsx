'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CameraBagsPage() {
  const types = [
    { type: 'Backpack', best: 'Travel, hiking' },
    { type: 'Shoulder/messenger', best: 'Urban, quick access' },
    { type: 'Sling', best: 'Light kit' },
    { type: 'Rolling', best: 'Heavy gear, airports' },
    { type: 'Insert/cube', best: 'Any bag conversion' }
  ];

  const features = [
    { feature: 'Weather sealing', importance: 'Essential' },
    { feature: 'Quick side access', importance: 'Very useful' },
    { feature: 'Tripod holder', importance: 'Convenient' },
    { feature: 'Laptop sleeve', importance: 'For editing' },
    { feature: 'Customizable dividers', importance: 'Flexibility' }
  ];

  const tips = [
    'Size for your kit + growth',
    'Weight when loaded',
    'Try before buying',
    'Weather protection',
    'Comfortable straps',
    'Quick access matters',
    'Don\'t advertise camera',
    'TSA carry-on friendly'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎒 Camera Bags</h1>
        <p className="text-gray-400 mb-8">Protect and transport gear</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">📋 Bag Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{t.type}</span>
                <span className="text-gray-400">{t.best}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">✨ Key Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{f.feature}</span>
                <span className="text-gray-400">{f.importance}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-teal-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Bag Selection Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-teal-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}