'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function UrbanTravelPage() {
  const cities = [
    { city: 'Tokyo', highlight: 'Neon, traditional, modern' },
    { city: 'New York', highlight: 'Street, architecture' },
    { city: 'Paris', highlight: 'Romance, landmarks' },
    { city: 'Hong Kong', highlight: 'Density, lights' },
    { city: 'Istanbul', highlight: 'East meets West' }
  ];

  const subjects = [
    { subject: 'Architecture', best: 'Blue hour' },
    { subject: 'Street life', best: 'Busy times' },
    { subject: 'Night scenes', best: 'After dark' },
    { subject: 'Markets', best: 'Morning activity' },
    { subject: 'Transit', best: 'Rush hour' }
  ];

  const tips = [
    'Research neighborhoods',
    'Walk extensively',
    'Public transit access',
    'Night photography gear',
    'Rooftop access',
    'Local events calendar',
    'Street food scenes',
    'Capture character'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏙️ Urban Travel</h1>
        <p className="text-gray-400 mb-8">City photography worldwide</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-fuchsia-400">📍 Top Cities</h2>
            {cities.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-fuchsia-400">{c.city}</span>
                <span className="text-gray-500">{c.highlight}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📸 Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{s.subject}</span>
                <span className="text-gray-500">{s.best}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-fuchsia-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Urban Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-fuchsia-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}