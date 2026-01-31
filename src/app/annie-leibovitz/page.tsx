'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AnnieLeibovitzPage() {
  const facts = [
    { fact: 'Born', detail: '1949, Connecticut' },
    { fact: 'Known for', detail: 'Celebrity portraits' },
    { fact: 'Publications', detail: 'Rolling Stone, Vanity Fair' },
    { fact: 'Style', detail: 'Theatrical, elaborate' }
  ];

  const works = [
    { image: 'John Lennon & Yoko Ono', year: '1980' },
    { image: 'Queen Elizabeth II', year: '2007' },
    { image: 'Demi Moore Pregnant', year: '1991' },
    { image: 'Disney Dream Portraits', year: '2007+' }
  ];

  const lessons = [
    'Collaborate with subjects',
    'Tell a story',
    'Use elaborate lighting',
    'Create memorable concepts',
    'Push creative boundaries',
    'Build relationships',
    'Master large productions',
    'Capture personality'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👑 Annie Leibovitz</h1>
        <p className="text-gray-400 mb-8">Queen of celebrity portraits</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📋 Quick Facts</h2>
            {facts.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{f.fact}</span>
                <span className="text-gray-400">{f.detail}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-fuchsia-400">🖼️ Iconic Works</h2>
            {works.map((w, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-fuchsia-400">{w.image}</span>
                <span className="text-gray-400">{w.year}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-fuchsia-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Leibovitz Lessons</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {lessons.map((l, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{l}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}