'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function UrbanPhotoPage() {
  const subjects = [
    { subject: 'Architecture', approach: 'Lines, patterns, scale' },
    { subject: 'Street life', approach: 'Candid, documentary' },
    { subject: 'Night scenes', approach: 'Lights, long exposure' },
    { subject: 'Details', approach: 'Textures, signage' },
    { subject: 'Contrasts', approach: 'Old/new, light/shadow' }
  ];

  const techniques = [
    { tech: 'Leading lines', effect: 'Draw eye through frame' },
    { tech: 'Reflections', effect: 'Puddles, glass' },
    { tech: 'Layers', effect: 'Depth, complexity' },
    { tech: 'Framing', effect: 'Windows, doorways' },
    { tech: 'Geometry', effect: 'Patterns, shapes' }
  ];

  const tips = [
    'Blue hour cityscapes',
    'Rain creates reflections',
    'Look up and down',
    'Find unique angles',
    'Include human elements',
    'Night transforms cities',
    'Explore back streets',
    'Safety awareness'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏙️ Urban Photography</h1>
        <p className="text-gray-400 mb-8">City exploration</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📷 Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{s.subject}</span>
                <span className="text-gray-500">{s.approach}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">🔧 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{t.tech}</span>
                <span className="text-gray-500">{t.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Urban Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}