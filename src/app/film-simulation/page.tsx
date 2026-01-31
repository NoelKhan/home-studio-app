'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FilmSimulationPage() {
  const popular = [
    { film: 'Kodak Portra', look: 'Warm, pastel skin tones' },
    { film: 'Fuji Pro 400H', look: 'Soft, slightly cool' },
    { film: 'Kodak Gold', look: 'Warm, contrasty' },
    { film: 'Ilford HP5', look: 'Classic B&W, grain' },
    { film: 'Cinestill 800T', look: 'Tungsten, halation' }
  ];

  const methods = [
    { method: 'LUTs', tool: 'Video/photo grading' },
    { method: 'Presets', tool: 'Lightroom, C1' },
    { method: 'VSCO', tool: 'Mobile/desktop' },
    { method: 'DxO FilmPack', tool: 'Dedicated software' },
    { method: 'Manual grading', tool: 'Curves, HSL' }
  ];

  const tips = [
    'Study real film',
    'Match grain to ISO',
    'Subtle is better',
    'Consider color science',
    'Shoot for the look',
    'Create custom presets',
    'Consistency matters',
    'Don\'t overdo effects'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎞️ Film Simulation</h1>
        <p className="text-gray-400 mb-8">Digital film looks</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📷 Popular Films</h2>
            {popular.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{p.film}</span>
                <span className="text-gray-500">{p.look}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">🔧 Methods</h2>
            {methods.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{m.method}</span>
                <span className="text-gray-500">{m.tool}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Simulation Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}