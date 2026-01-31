'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TripodHeadsPage() {
  const headTypes = [
    { type: 'Ball Head', movement: 'All directions', precision: 'Moderate', use: 'General, travel' },
    { type: 'Pan/Tilt (3-Way)', movement: 'Axis by axis', precision: 'High', use: 'Studio, architecture' },
    { type: 'Geared Head', movement: 'Micro adjustments', precision: 'Very high', use: 'Product, macro' },
    { type: 'Gimbal', movement: 'Balanced rotation', precision: 'Medium', use: 'Long telephoto' },
    { type: 'Fluid Head', movement: 'Smooth panning', precision: 'Medium', use: 'Video' }
  ];

  const features = [
    { feature: 'Quick Release', importance: 'Essential', note: 'Arca-Swiss most common' },
    { feature: 'Load Capacity', importance: 'Critical', note: 'Match to heaviest setup' },
    { feature: 'Friction Control', importance: 'Important', note: 'Prevents drooping' },
    { feature: 'Bubble Level', importance: 'Helpful', note: 'For horizons' }
  ];

  const tips = [
    'Buy head rated for 1.5x your gear weight',
    'Arca-Swiss plates are universal standard',
    'Quality heads outlast cheap tripods',
    'Test before buying if possible',
    'Consider weight for travel',
    'Match head to shooting style'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔩 Tripod Heads</h1>
        <p className="text-gray-400 mb-8">Choose the right head for your needs</p>

        <h2 className="text-2xl font-bold mb-4">🎯 Head Types</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {headTypes.map((h, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{h.type}</h3>
              <p className="text-sm text-cyan-400">Precision: {h.precision}</p>
              <p className="text-xs text-gray-400">Best for: {h.use}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚙️ Key Features</h2>
            {features.map((f, i) => (
              <div key={i} className="mb-3">
                <div className="flex justify-between"><span className="text-cyan-400">{f.feature}</span><span className="text-yellow-400">{f.importance}</span></div>
                <p className="text-xs text-gray-400">{f.note}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Tripod Head Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}