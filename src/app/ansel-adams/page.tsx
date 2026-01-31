'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AnselAdamsPage() {
  const facts = [
    { fact: 'Born', detail: '1902, San Francisco' },
    { fact: 'Known for', detail: 'American West landscapes' },
    { fact: 'Technique', detail: 'Zone System' },
    { fact: 'Camera', detail: 'Large format 8x10' }
  ];

  const works = [
    { image: 'Moonrise, Hernandez', year: '1941' },
    { image: 'Clearing Winter Storm', year: '1944' },
    { image: 'Moon and Half Dome', year: '1960' },
    { image: 'Tetons and Snake River', year: '1942' }
  ];

  const lessons = [
    'Master exposure control',
    'Previsualize your shot',
    'Learn the Zone System',
    'Use filters for contrast',
    'Patience is essential',
    'Know your locations',
    'Print mastery matters',
    'Nature deserves respect'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏔️ Ansel Adams</h1>
        <p className="text-gray-400 mb-8">Master of landscape</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📋 Quick Facts</h2>
            {facts.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{f.fact}</span>
                <span className="text-gray-400">{f.detail}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">🖼️ Famous Works</h2>
            {works.map((w, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{w.image}</span>
                <span className="text-gray-400">{w.year}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Learn from Adams</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {lessons.map((l, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{l}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}