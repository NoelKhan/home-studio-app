'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoCriticismPage() {
  const approaches = [
    { approach: 'Formal analysis', focus: 'Technical, aesthetic' },
    { approach: 'Historical', focus: 'Context, period' },
    { approach: 'Semiotic', focus: 'Signs, meaning' },
    { approach: 'Sociological', focus: 'Culture, society' },
    { approach: 'Feminist', focus: 'Gender, gaze' }
  ];

  const critics = [
    { critic: 'John Szarkowski', era: 'MoMA curator' },
    { critic: 'Susan Sontag', era: 'Cultural critic' },
    { critic: 'Geoff Dyer', era: 'Contemporary' },
    { critic: 'Sean O\'Hagan', era: 'Guardian critic' },
    { critic: 'Jörg Colberg', era: 'Conscientious blog' }
  ];

  const tips = [
    'Criticism enriches understanding',
    'Multiple interpretations valid',
    'Context essential',
    'Technical + conceptual',
    'Write about your work',
    'Accept criticism gracefully',
    'Learn from feedback',
    'Develop critical eye'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📝 Photo Criticism</h1>
        <p className="text-gray-400 mb-8">Critical discourse</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-lime-400">🔬 Approaches</h2>
            {approaches.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-lime-400">{a.approach}</span>
                <span className="text-gray-500">{a.focus}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">✍️ Notable Critics</h2>
            {critics.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{c.critic}</span>
                <span className="text-gray-500">{c.era}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-lime-900/50 to-green-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Critical Thinking</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-lime-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}