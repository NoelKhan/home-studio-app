'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FogPhotoPage() {
  const types = [
    { type: 'Ground fog', character: 'Low lying, layers' },
    { type: 'Radiation fog', character: 'Early morning, valleys' },
    { type: 'Sea fog', character: 'Coastal, rolling' },
    { type: 'Forest fog', character: 'Mystical, atmospheric' },
    { type: 'Urban fog', character: 'City lights glow' }
  ];

  const techniques = [
    { tech: 'Overexpose slightly', why: 'Fog is mid-tone' },
    { tech: 'Telephoto compression', why: 'Layer emphasis' },
    { tech: 'Backlight', why: 'Dramatic rays' },
    { tech: 'Silhouettes', why: 'Strong shapes' },
    { tech: 'Layers', why: 'Depth and mystery' }
  ];

  const tips = [
    'Wake early for fog',
    'Check weather forecasts',
    'Protect gear from moisture',
    'Slightly overexpose',
    'Simple compositions',
    'Fog softens everything',
    'Look for light rays',
    'Include scale elements'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌫️ Fog Photography</h1>
        <p className="text-gray-400 mb-8">Atmospheric mystery</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-gray-400">🌫️ Fog Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-gray-300">{t.type}</span>
                <span className="text-gray-500">{t.character}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-slate-400">📷 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-slate-300">{t.tech}</span>
                <span className="text-gray-500">{t.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-800/50 to-slate-800/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Fog Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-gray-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}