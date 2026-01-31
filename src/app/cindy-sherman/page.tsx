'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CindyShermanPage() {
  const facts = [
    { fact: 'Born', detail: '1954, New Jersey' },
    { fact: 'Known for', detail: 'Conceptual self-portraits' },
    { fact: 'Style', detail: 'Transforms into characters' },
    { fact: 'Medium', detail: 'Photography as art' }
  ];

  const works = [
    { image: 'Untitled Film Stills', year: '1977-80' },
    { image: 'Centerfolds', year: '1981' },
    { image: 'History Portraits', year: '1989-90' },
    { image: 'Clowns', year: '2003-04' }
  ];

  const lessons = [
    'Photography is art',
    'Question identity',
    'Transform yourself',
    'Create characters',
    'Challenge conventions',
    'Concept over technique',
    'Make statements',
    'Art can provoke'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎭 Cindy Sherman</h1>
        <p className="text-gray-400 mb-8">Queen of conceptual art</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">📋 Quick Facts</h2>
            {facts.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{f.fact}</span>
                <span className="text-gray-400">{f.detail}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">🖼️ Major Series</h2>
            {works.map((w, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{w.image}</span>
                <span className="text-gray-400">{w.year}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Sherman Lessons</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {lessons.map((l, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-rose-400">•</span>{l}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}