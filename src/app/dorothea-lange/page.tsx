'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DorotheaLangePage() {
  const facts = [
    { fact: 'Born', detail: '1895, New Jersey' },
    { fact: 'Known for', detail: '"Migrant Mother"' },
    { fact: 'Era', detail: 'Great Depression' },
    { fact: 'Work', detail: 'FSA Documentary' }
  ];

  const works = [
    { image: 'Migrant Mother', year: '1936' },
    { image: 'White Angel Breadline', year: '1933' },
    { image: 'Toward Los Angeles', year: '1937' },
    { image: 'Japanese Internment', year: '1942' }
  ];

  const lessons = [
    'Photography as social change',
    'Capture human dignity',
    'Tell important stories',
    'Empathy in approach',
    'Document for history',
    'Simple is powerful',
    'Context matters',
    'Give voice to voiceless'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Dorothea Lange</h1>
        <p className="text-gray-400 mb-8">Voice of the people</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📋 Quick Facts</h2>
            {facts.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{f.fact}</span>
                <span className="text-gray-400">{f.detail}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">🖼️ Important Works</h2>
            {works.map((w, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{w.image}</span>
                <span className="text-gray-400">{w.year}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Lange Lessons</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {lessons.map((l, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{l}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}