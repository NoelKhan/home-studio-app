'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoPioneersPage() {
  const inventors = [
    { name: 'Joseph Niépce', contribution: 'First photograph' },
    { name: 'Louis Daguerre', contribution: 'Daguerreotype' },
    { name: 'William Talbot', contribution: 'Calotype/negative' },
    { name: 'George Eastman', contribution: 'Kodak, roll film' },
    { name: 'Oskar Barnack', contribution: 'Leica, 35mm' }
  ];

  const artists = [
    { name: 'Julia Margaret Cameron', contribution: 'Portraiture pioneer' },
    { name: 'Edward Steichen', contribution: 'Fashion, MoMA' },
    { name: 'Alfred Stieglitz', contribution: 'Art photography' },
    { name: 'Man Ray', contribution: 'Experimental' },
    { name: 'Weegee', contribution: 'News photography' }
  ];

  const tips = [
    'Pioneers took risks',
    'Combined art + science',
    'Created new possibilities',
    'Changed how we see',
    'Built on each other',
    'Faced skepticism',
    'Persevered through failure',
    'Left lasting legacy'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌟 Photo Pioneers</h1>
        <p className="text-gray-400 mb-8">Those who shaped photography</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">🔬 Inventors</h2>
            {inventors.map((i, idx) => (
              <div key={idx} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{i.name}</span>
                <span className="text-gray-500">{i.contribution}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🎨 Artists</h2>
            {artists.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{a.name}</span>
                <span className="text-gray-500">{a.contribution}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-900/50 to-green-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Pioneer Spirit</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-emerald-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}