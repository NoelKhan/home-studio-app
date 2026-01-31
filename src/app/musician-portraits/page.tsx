'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MusicianPortraitsPage() {
  const elements = [
    { element: 'Instrument', role: 'Identity, connection' },
    { element: 'Lighting', role: 'Mood, genre match' },
    { element: 'Background', role: 'Context, story' },
    { element: 'Wardrobe', role: 'Style, brand' },
    { element: 'Expression', role: 'Passion, intensity' }
  ];

  const styles = [
    { genre: 'Classical', approach: 'Elegant, formal' },
    { genre: 'Jazz', approach: 'Moody, atmospheric' },
    { genre: 'Rock', approach: 'Edgy, dramatic' },
    { genre: 'Pop', approach: 'Bright, colorful' },
    { genre: 'Hip hop', approach: 'Urban, bold' }
  ];

  const tips = [
    'Instrument in frame',
    'Match genre mood',
    'Action and portrait',
    'Environmental context',
    'Capture personality',
    'Multiple looks',
    'Usable for press',
    'Square + horizontal crops'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎹 Musician Portraits</h1>
        <p className="text-gray-400 mb-8">Solo artist photos</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">📋 Key Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{e.element}</span>
                <span className="text-gray-500">{e.role}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🎵 Genre Styles</h2>
            {styles.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{s.genre}</span>
                <span className="text-gray-500">{s.approach}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Portrait Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-indigo-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}