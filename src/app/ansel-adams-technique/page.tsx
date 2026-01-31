'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AnselAdamsTechniquePage() {
  const principles = [
    { principle: 'Previsualization', meaning: 'See before shooting' },
    { principle: 'Zone System', meaning: 'Exposure control' },
    { principle: 'Sharp focus', meaning: 'f/64 depth' },
    { principle: 'Dramatic tones', meaning: 'Full range B&W' },
    { principle: 'Patience', meaning: 'Wait for light' }
  ];

  const technical = [
    { technique: 'Large format', equivalent: 'Highest resolution' },
    { technique: 'Tripod always', equivalent: 'Maximum sharpness' },
    { technique: 'Red filter B&W', equivalent: 'Dramatic skies' },
    { technique: 'Dodge/burn', equivalent: 'Local adjustments' },
    { technique: 'Print mastery', equivalent: 'Final expression' }
  ];

  const tips = [
    'Study his work',
    'Learn the zone system',
    'Patience with weather',
    'Return to locations',
    'B&W reveals form',
    'Print is final step',
    'Composition is key',
    'Technical mastery needed'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏔️ Ansel Adams Technique</h1>
        <p className="text-gray-400 mb-8">Master landscape photography approach</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-zinc-400">📋 Principles</h2>
            {principles.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-zinc-300">{p.principle}</span>
                <span className="text-gray-500">{p.meaning}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-stone-400">🔧 Technical</h2>
            {technical.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-stone-300">{t.technique}</span>
                <span className="text-gray-500">{t.equivalent}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-zinc-800/50 to-stone-800/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Adams Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-zinc-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}