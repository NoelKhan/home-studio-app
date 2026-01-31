'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DocumentaryPhotographyPage() {
  const genres = [
    { genre: 'Photojournalism', focus: 'News events' },
    { genre: 'Social documentary', focus: 'Social issues' },
    { genre: 'War photography', focus: 'Conflict zones' },
    { genre: 'Environmental', focus: 'Nature/climate' },
    { genre: 'Street documentary', focus: 'Daily life' }
  ];

  const legends = [
    { photographer: 'James Nachtwey', known: 'War photography' },
    { photographer: 'Sebastião Salgado', known: 'Human condition' },
    { photographer: 'Mary Ellen Mark', known: 'Social margins' },
    { photographer: 'Eugene Smith', known: 'Photo essays' },
    { photographer: 'Don McCullin', known: 'Conflict, poverty' }
  ];

  const tips = [
    'Tell important stories',
    'Ethics are paramount',
    'Access is everything',
    'Long-term commitment',
    'Build trust with subjects',
    'Context matters',
    'Preserve truth',
    'Impact over aesthetics'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📰 Documentary Photography</h1>
        <p className="text-gray-400 mb-8">Truth and storytelling</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📋 Genres</h2>
            {genres.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{g.genre}</span>
                <span className="text-gray-500">{g.focus}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">🏆 Legends</h2>
            {legends.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{l.photographer}</span>
                <span className="text-gray-500">{l.known}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Documentary Ethics</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}