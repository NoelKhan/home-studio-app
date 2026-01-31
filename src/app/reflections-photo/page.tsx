'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ReflectionsPhotoPage() {
  const surfaces = [
    { surface: 'Water', best: 'Calm, dawn/dusk' },
    { surface: 'Glass/windows', best: 'Buildings, night' },
    { surface: 'Mirrors', best: 'Creative portraits' },
    { surface: 'Metal', best: 'Abstract, distorted' },
    { surface: 'Wet surfaces', best: 'After rain' }
  ];

  const techniques = [
    { technique: 'Polarizer', effect: 'Control reflections' },
    { technique: 'Low angle', effect: 'Better water shots' },
    { technique: 'Symmetry crop', effect: 'Perfect mirror' },
    { technique: 'Phone trick', effect: 'Fake puddle' }
  ];

  const tips = [
    'Calm water is mirror',
    'Low angle helps',
    'Polarizer controls glare',
    'After rain is gold',
    'Phone under camera trick',
    'Night city reflections',
    'Seek puddles',
    'Flip for effect'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🪞 Reflections</h1>
        <p className="text-gray-400 mb-8">Mirror worlds</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">💧 Surfaces</h2>
            {surfaces.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{s.surface}</span>
                <span className="text-gray-400">{s.best}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📸 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.technique}</span>
                <span className="text-gray-400">{t.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Reflection Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}