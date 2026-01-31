'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ConceptualPage() {
  const process = [
    { step: 'Concept development', output: 'Core idea' },
    { step: 'Visual planning', output: 'Sketches/mood board' },
    { step: 'Production', output: 'Shooting' },
    { step: 'Post-production', output: 'Final vision' }
  ];

  const themes = [
    { theme: 'Identity', explores: 'Self, perception' },
    { theme: 'Society', explores: 'Culture, norms' },
    { theme: 'Nature', explores: 'Environment, connection' },
    { theme: 'Emotion', explores: 'Feelings, states' }
  ];

  const tips = [
    'Start with the idea',
    'Write it down first',
    'Sketch your vision',
    'Gather inspiration',
    'Plan every element',
    'Meaning over aesthetics',
    'Challenge viewers',
    'Series work best'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💭 Conceptual Photography</h1>
        <p className="text-gray-400 mb-8">Ideas brought to life</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📋 Process</h2>
            {process.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{p.step}</span>
                <span className="text-gray-400">{p.output}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">🎭 Themes</h2>
            {themes.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{t.theme}</span>
                <span className="text-gray-400">{t.explores}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Conceptual Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}