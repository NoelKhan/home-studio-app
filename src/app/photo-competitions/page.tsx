'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoCompetitionsPage() {
  const types = [
    { type: 'Local contests', benefit: 'Build confidence' },
    { type: 'National awards', benefit: 'Recognition' },
    { type: 'International', benefit: 'Major exposure' },
    { type: 'Online contests', benefit: 'Easy entry' }
  ];

  const tips = [
    'Read rules carefully',
    'Submit best work only',
    'Check AI rules',
    'Meet deadlines',
    'Research past winners',
    'Match contest style',
    'Prepare artist statement',
    'Network at events'
  ];

  const notable = [
    { contest: 'World Press Photo', focus: 'Photojournalism' },
    { contest: 'Sony World Photo', focus: 'All categories' },
    { contest: 'National Geographic', focus: 'Nature, travel' },
    { contest: 'IPA', focus: 'Professional' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏆 Photo Competitions</h1>
        <p className="text-gray-400 mb-8">Win recognition</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">📊 Competition Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{t.type}</span>
                <span className="text-gray-400">{t.benefit}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">⭐ Notable Contests</h2>
            {notable.map((n, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{n.contest}</span>
                <span className="text-gray-400">{n.focus}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Competition Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}