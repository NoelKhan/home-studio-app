'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function HenriCartierBressonPage() {
  const facts = [
    { fact: 'Born', detail: '1908, France' },
    { fact: 'Known for', detail: '"Decisive Moment"' },
    { fact: 'Camera', detail: 'Leica 35mm' },
    { fact: 'Founded', detail: 'Magnum Photos' }
  ];

  const works = [
    { image: 'Behind Gare Saint-Lazare', year: '1932' },
    { image: 'Hyères, France', year: '1932' },
    { image: 'Sunday on the Seine', year: '1938' },
    { image: 'Gandhi Funeral', year: '1948' }
  ];

  const lessons = [
    'Wait for the decisive moment',
    'Geometry matters',
    'Be invisible',
    'Never crop',
    'See before shooting',
    'Patience is everything',
    'Master composition',
    'Work intuitively'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Henri Cartier-Bresson</h1>
        <p className="text-gray-400 mb-8">Father of street photography</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📋 Quick Facts</h2>
            {facts.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{f.fact}</span>
                <span className="text-gray-400">{f.detail}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">🖼️ Iconic Images</h2>
            {works.map((w, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{w.image}</span>
                <span className="text-gray-400">{w.year}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 HCB Lessons</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {lessons.map((l, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{l}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}