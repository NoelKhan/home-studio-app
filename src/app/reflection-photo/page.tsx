'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ReflectionPhotoPage() {
  const surfaces = [
    { surface: 'Still water', quality: 'Perfect mirror' },
    { surface: 'Puddles', quality: 'Urban reflections' },
    { surface: 'Glass/windows', quality: 'City scenes' },
    { surface: 'Wet surfaces', quality: 'After rain' },
    { surface: 'Mirrors', quality: 'Creative compositions' }
  ];

  const techniques = [
    { tech: 'Low angle', effect: 'More reflection visible' },
    { tech: 'Symmetry', effect: 'Perfect mirror effect' },
    { tech: 'Polarizer', effect: 'Control reflections' },
    { tech: 'Long exposure', effect: 'Smooth water' },
    { tech: 'Abstract crop', effect: 'Disorientation' }
  ];

  const tips = [
    'Get low to surface',
    'Calm conditions help',
    'Early morning best',
    'Include distortions',
    'Break symmetry rule',
    'Polarizer control',
    'Rain creates puddles',
    'Invert for effect'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🪞 Reflection Photography</h1>
        <p className="text-gray-400 mb-8">Mirror images</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">💧 Reflective Surfaces</h2>
            {surfaces.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{s.surface}</span>
                <span className="text-gray-500">{s.quality}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📷 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.tech}</span>
                <span className="text-gray-500">{t.effect}</span>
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