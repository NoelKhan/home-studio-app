'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function IconicImagesPage() {
  const historical = [
    { image: 'Migrant Mother', photographer: 'Dorothea Lange' },
    { image: 'Afghan Girl', photographer: 'Steve McCurry' },
    { image: 'Moonrise Hernandez', photographer: 'Ansel Adams' },
    { image: 'Napalm Girl', photographer: 'Nick Ut' },
    { image: 'Tank Man', photographer: 'Jeff Widener' }
  ];

  const qualities = [
    { quality: 'Timing', why: 'Decisive moment' },
    { quality: 'Emotion', why: 'Human connection' },
    { quality: 'Context', why: 'Historical significance' },
    { quality: 'Composition', why: 'Visual power' },
    { quality: 'Story', why: 'Narrative depth' }
  ];

  const tips = [
    'Icons capture zeitgeist',
    'Often spontaneous',
    'Require preparation',
    'Change perceptions',
    'Stand test of time',
    'Tell human stories',
    'Technical excellence',
    'Right place, right time'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🖼️ Iconic Images</h1>
        <p className="text-gray-400 mb-8">Photos that changed the world</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📸 Famous Images</h2>
            {historical.map((h, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{h.image}</span>
                <span className="text-gray-500">{h.photographer}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">✨ What Makes Iconic</h2>
            {qualities.map((q, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{q.quality}</span>
                <span className="text-gray-500">{q.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Creating Iconic Work</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}