'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SeasonalPortraitsPage() {
  const spring = [
    { element: 'Cherry blossoms', use: 'Backdrop, foreground' },
    { element: 'Fresh greenery', use: 'Natural frames' },
    { element: 'Flower fields', use: 'Colorful settings' },
    { element: 'Soft light', use: 'Overcast days' },
    { element: 'Pastels', use: 'Wardrobe colors' }
  ];

  const fallWinter = [
    { element: 'Fall foliage', use: 'Warm backdrop' },
    { element: 'Golden light', use: 'Lower sun angle' },
    { element: 'Snow', use: 'Clean, bright' },
    { element: 'Cozy layers', use: 'Wardrobe interest' },
    { element: 'Holiday lights', use: 'Bokeh backgrounds' }
  ];

  const tips = [
    'Match wardrobe to season',
    'Use seasonal elements',
    'Morning/evening light',
    'Weather considerations',
    'Location scouting',
    'Peak timing research',
    'Backup plans',
    'Seasonal moods'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🍃 Seasonal Portraits</h1>
        <p className="text-gray-400 mb-8">Portraits throughout the year</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">🌸 Spring/Summer</h2>
            {spring.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{s.element}</span>
                <span className="text-gray-500">{s.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">🍂 Fall/Winter</h2>
            {fallWinter.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{f.element}</span>
                <span className="text-gray-500">{f.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Seasonal Portrait Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}