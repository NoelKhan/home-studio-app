'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AutumnPhotographyPage() {
  const subjects = [
    { subject: 'Fall foliage', timing: 'Peak color weeks' },
    { subject: 'Misty mornings', timing: 'Early AM' },
    { subject: 'Harvest scenes', timing: 'September-October' },
    { subject: 'Wildlife', timing: 'Migration' }
  ];

  const locations = [
    { type: 'Forest roads', why: 'Color canopy' },
    { type: 'Lakes/ponds', why: 'Reflections' },
    { type: 'Mountains', why: 'Grand views' },
    { type: 'Farms', why: 'Rustic charm' }
  ];

  const tips = [
    'Track foliage reports',
    'Overcast enhances colors',
    'Use polarizer filter',
    'Shoot backlit leaves',
    'Include foreground interest',
    'Early morning mist',
    'Rain makes colors pop',
    'Try long exposures'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🍁 Autumn Photography</h1>
        <p className="text-gray-400 mb-8">Capture fall colors</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">🍂 Fall Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{s.subject}</span>
                <span className="text-gray-400">{s.timing}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📍 Best Locations</h2>
            {locations.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{l.type}</span>
                <span className="text-gray-400">{l.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Autumn Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}