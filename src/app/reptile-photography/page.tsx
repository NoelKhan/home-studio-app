'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ReptilePhotographyPage() {
  const subjects = [
    { reptile: 'Snakes', challenge: 'Finding, safety' },
    { reptile: 'Lizards', challenge: 'Fast, skittish' },
    { reptile: 'Turtles', challenge: 'Slow, patient' },
    { reptile: 'Crocodilians', challenge: 'Distance, danger' },
    { reptile: 'Amphibians', challenge: 'Wet environments' }
  ];

  const techniques = [
    { tech: 'Low angle', benefit: 'Eye-level drama' },
    { tech: 'Macro detail', benefit: 'Scales, eyes' },
    { tech: 'Basking shots', benefit: 'Warming behavior' },
    { tech: 'Habitat context', benefit: 'Environmental story' },
    { tech: 'Patience', benefit: 'Wait for action' }
  ];

  const tips = [
    'Safety first always',
    'Know venomous species',
    'Morning basking',
    'Rocks and logs',
    'Macro for details',
    'Low angles powerful',
    'Slow movements',
    'Never handle wild'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🦎 Reptile Photography</h1>
        <p className="text-gray-400 mb-8">Cold-blooded subjects</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🐍 Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{s.reptile}</span>
                <span className="text-gray-500">{s.challenge}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">🔧 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{t.tech}</span>
                <span className="text-gray-500">{t.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Reptile Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}