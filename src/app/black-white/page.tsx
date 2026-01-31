'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BlackWhitePage() {
  const elements = [
    { element: 'Contrast', importance: 'Creates drama' },
    { element: 'Texture', importance: 'Adds depth' },
    { element: 'Shape', importance: 'Strong composition' },
    { element: 'Light/shadow', importance: 'Defines form' },
    { element: 'Lines', importance: 'Guides eye' }
  ];

  const subjects = [
    { subject: 'Portraits', why: 'Emotion, timeless' },
    { subject: 'Architecture', why: 'Lines, geometry' },
    { subject: 'Street', why: 'Documentary feel' },
    { subject: 'Landscape', why: 'Dramatic mood' },
    { subject: 'Fine art', why: 'Artistic expression' }
  ];

  const tips = [
    'Shoot in RAW + B&W preview',
    'Look for contrast',
    'Think in tones, not colors',
    'Strong light works well',
    'Use red/orange filters',
    'Convert in post (control)',
    'Study the masters',
    'Not all photos work B&W'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚫ Black & White Photography</h1>
        <p className="text-gray-400 mb-8">Monochrome artistry</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-gray-300">🎨 Key Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-gray-300">{e.element}</span>
                <span className="text-gray-400">{e.importance}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-gray-300">📸 Best Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-gray-300">{s.subject}</span>
                <span className="text-gray-400">{s.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 B&W Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-white">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}