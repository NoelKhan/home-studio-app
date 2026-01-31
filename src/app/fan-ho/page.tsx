'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FanHoPage() {
  const facts = [
    { fact: 'Born', detail: '1931, Shanghai' },
    { fact: 'Known for', detail: 'Hong Kong street' },
    { fact: 'Style', detail: 'Light, shadow, geometry' },
    { fact: 'Also', detail: 'Film director' }
  ];

  const works = [
    { image: 'Approaching Shadow', year: '1954' },
    { image: 'Hong Kong Yesterday', year: '1950s-60s' },
    { image: 'As Evening Hurries By', year: '1955' },
    { image: 'Different Directions', year: '1950s' }
  ];

  const lessons = [
    'Master light and shadow',
    'Find geometric patterns',
    'Patience for perfect moment',
    'Simple compositions win',
    'Morning/evening light',
    'Look for silhouettes',
    'Document your city',
    'Atmosphere over detail'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌅 Fan Ho</h1>
        <p className="text-gray-400 mb-8">Master of light and shadow</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📋 Quick Facts</h2>
            {facts.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{f.fact}</span>
                <span className="text-gray-400">{f.detail}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">🖼️ Famous Works</h2>
            {works.map((w, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{w.image}</span>
                <span className="text-gray-400">{w.year}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Fan Ho Lessons</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {lessons.map((l, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{l}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}