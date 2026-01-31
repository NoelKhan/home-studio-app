'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ShotTypesPage() {
  const shots = [
    { shot: 'Extreme wide', use: 'Establishing, scale' },
    { shot: 'Wide shot', use: 'Full body, context' },
    { shot: 'Medium', use: 'Waist up, dialogue' },
    { shot: 'Close-up', use: 'Face, emotion' },
    { shot: 'Extreme CU', use: 'Detail, intimacy' }
  ];

  const angles = [
    { angle: 'Eye level', effect: 'Neutral, natural' },
    { angle: 'Low angle', effect: 'Power, dominance' },
    { angle: 'High angle', effect: 'Vulnerability' },
    { angle: 'Bird\'s eye', effect: 'Overview, patterns' },
    { angle: 'Dutch angle', effect: 'Tension, unease' }
  ];

  const tips = [
    'Match shot to story',
    'Vary your shots',
    'Establish then detail',
    'Angles convey emotion',
    'Close-up for impact',
    'Wide for context',
    'Medium for dialogue',
    'Cut between sizes'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎞️ Shot Types</h1>
        <p className="text-gray-400 mb-8">Framing vocabulary</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📐 Shot Sizes</h2>
            {shots.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{s.shot}</span>
                <span className="text-gray-500">{s.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📷 Angles</h2>
            {angles.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{a.angle}</span>
                <span className="text-gray-500">{a.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Shot Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}