'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BoudoirPhotoPage() {
  const essentials = [
    { item: 'Privacy', why: 'Client comfort' },
    { item: 'Comfortable space', why: 'Relaxation' },
    { item: 'Good lighting', why: 'Flattering' },
    { item: 'Posing guidance', why: 'Confidence' },
    { item: 'Variety of looks', why: 'Options' }
  ];

  const clientExperience = [
    { phase: 'Consultation', focus: 'Build trust' },
    { phase: 'Preparation', focus: 'Wardrobe, hair, makeup' },
    { phase: 'Session', focus: 'Direction, comfort' },
    { phase: 'Reveal', focus: 'Emotional delivery' }
  ];

  const tips = [
    'Consultation essential',
    'Create safe environment',
    'Direct poses confidently',
    'Flatter all body types',
    'Use flattering angles',
    'Soft light is key',
    'Build client confidence',
    'Professional boundaries'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💫 Boudoir Photography</h1>
        <p className="text-gray-400 mb-8">Intimate portrait sessions</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">✨ Essentials</h2>
            {essentials.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{e.item}</span>
                <span className="text-gray-400">{e.why}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">💖 Client Experience</h2>
            {clientExperience.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{c.phase}</span>
                <span className="text-gray-400">{c.focus}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Boudoir Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-rose-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}