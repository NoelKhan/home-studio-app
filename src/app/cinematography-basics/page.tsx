'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CinematographyBasicsPage() {
  const elements = [
    { element: 'Composition', role: 'Frame arrangement' },
    { element: 'Camera movement', role: 'Kinetic storytelling' },
    { element: 'Lighting', role: 'Mood, atmosphere' },
    { element: 'Lens choice', role: 'Perspective, depth' },
    { element: 'Color', role: 'Emotion, meaning' }
  ];

  const storytelling = [
    { technique: 'Shot size', effect: 'Intimacy, scale' },
    { technique: 'Angle', effect: 'Power dynamics' },
    { technique: 'Movement', effect: 'Energy, emotion' },
    { technique: 'Focus', effect: 'Attention direction' },
    { technique: 'Depth of field', effect: 'Isolation, context' }
  ];

  const tips = [
    'Every shot tells story',
    'Lighting creates mood',
    'Movement has meaning',
    'Lens choice matters',
    'Color supports emotion',
    'Study classic films',
    'Practice composition',
    'Plan before shooting'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎥 Cinematography Basics</h1>
        <p className="text-gray-400 mb-8">Visual storytelling</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">🎬 Core Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{e.element}</span>
                <span className="text-gray-500">{e.role}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📖 Storytelling</h2>
            {storytelling.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{s.technique}</span>
                <span className="text-gray-500">{s.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Cinematography Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}