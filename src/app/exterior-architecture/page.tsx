'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ExteriorArchitecturePage() {
  const considerations = [
    { factor: 'Light direction', impact: 'Facade illumination' },
    { factor: 'Weather', impact: 'Sky drama, reflections' },
    { factor: 'Time of day', impact: 'Color, shadows' },
    { factor: 'Surroundings', impact: 'Context, clutter' },
    { factor: 'Viewpoint', impact: 'Perspective, scale' }
  ];

  const techniques = [
    { tech: 'Straight-on', effect: 'Symmetry, minimal distortion' },
    { tech: 'Corner view', effect: '3D depth' },
    { tech: 'Looking up', effect: 'Dramatic converging lines' },
    { tech: 'Long exposure', effect: 'Clouds, traffic blur' },
    { tech: 'Night', effect: 'Lit buildings, blue hour' }
  ];

  const tips = [
    'Blue hour is magic',
    'Scout best angles',
    'Return for different light',
    'Watch background clutter',
    'Include sky interest',
    'People add scale',
    'Correct verticals',
    'Weather adds drama'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏢 Exterior Architecture</h1>
        <p className="text-gray-400 mb-8">Building facades</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-slate-400">🌤️ Considerations</h2>
            {considerations.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-slate-300">{c.factor}</span>
                <span className="text-gray-500">{c.impact}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-gray-300">📷 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-gray-300">{t.tech}</span>
                <span className="text-gray-500">{t.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-slate-800/50 to-gray-800/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Exterior Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-slate-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}