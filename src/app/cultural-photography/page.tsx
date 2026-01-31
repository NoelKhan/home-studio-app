'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CulturalPhotographyPage() {
  const subjects = [
    { subject: 'Festivals', highlight: 'Color, movement' },
    { subject: 'Religious ceremonies', highlight: 'Spirituality' },
    { subject: 'Traditional dress', highlight: 'Heritage' },
    { subject: 'Crafts', highlight: 'Artisans at work' },
    { subject: 'Markets', highlight: 'Daily life' }
  ];

  const destinations = [
    { place: 'India (Holi)', best: 'Festival of colors' },
    { place: 'Japan', best: 'Traditional/modern blend' },
    { place: 'Morocco', best: 'Souks, crafts' },
    { place: 'Peru', best: 'Andean traditions' },
    { place: 'Ethiopia', best: 'Ancient cultures' }
  ];

  const tips = [
    'Research customs first',
    'Ask permission always',
    'Respect sacred spaces',
    'Learn some language',
    'Hire local guides',
    'Give back to community',
    'Tell authentic stories',
    'Avoid exploitation'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌍 Cultural Photography</h1>
        <p className="text-gray-400 mb-8">Documenting cultures respectfully</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📸 Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{s.subject}</span>
                <span className="text-gray-500">{s.highlight}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📍 Destinations</h2>
            {destinations.map((d, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{d.place}</span>
                <span className="text-gray-500">{d.best}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Cultural Ethics</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}