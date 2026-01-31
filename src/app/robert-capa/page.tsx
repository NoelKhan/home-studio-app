'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function RobertCapaPage() {
  const facts = [
    { fact: 'Born', detail: '1913, Hungary' },
    { fact: 'Known for', detail: 'War photography' },
    { fact: 'Quote', detail: '"If your pictures aren\'t good enough, you\'re not close enough"' },
    { fact: 'Founded', detail: 'Magnum Photos' }
  ];

  const works = [
    { image: 'D-Day Landing', year: '1944' },
    { image: 'Falling Soldier', year: '1936' },
    { image: 'Spanish Civil War', year: '1936-39' },
    { image: 'Israel Independence', year: '1948' }
  ];

  const lessons = [
    'Get close to action',
    'Courage reveals truth',
    'Risk for the shot',
    'Document history',
    'Human side of war',
    'Moments matter',
    'Tell urgent stories',
    'Photography as witness'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚔️ Robert Capa</h1>
        <p className="text-gray-400 mb-8">Greatest war photographer</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📋 Quick Facts</h2>
            {facts.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{f.fact}</span>
                <span className="text-gray-400 text-xs">{f.detail}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">🖼️ Iconic Works</h2>
            {works.map((w, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{w.image}</span>
                <span className="text-gray-400">{w.year}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Capa Lessons</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {lessons.map((l, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{l}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}