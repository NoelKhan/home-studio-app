'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SteveMcCurryPage() {
  const facts = [
    { fact: 'Born', detail: '1950, Philadelphia' },
    { fact: 'Known for', detail: '"Afghan Girl"' },
    { fact: 'Style', detail: 'Vivid color, portraits' },
    { fact: 'Work', detail: 'National Geographic' }
  ];

  const works = [
    { image: 'Afghan Girl', year: '1984' },
    { image: 'Train Station, India', year: '1983' },
    { image: 'Dust Storm, India', year: '1983' },
    { image: 'Shaolin Monks', year: '2004' }
  ];

  const lessons = [
    'Eyes tell the story',
    'Seek authentic moments',
    'Color creates emotion',
    'Travel with purpose',
    'Patience reveals truth',
    'Connect with subjects',
    'Light is everything',
    'Simple compositions'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌏 Steve McCurry</h1>
        <p className="text-gray-400 mb-8">Master of color and soul</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📋 Quick Facts</h2>
            {facts.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{f.fact}</span>
                <span className="text-gray-400">{f.detail}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🖼️ Iconic Images</h2>
            {works.map((w, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{w.image}</span>
                <span className="text-gray-400">{w.year}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 McCurry Lessons</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {lessons.map((l, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{l}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}