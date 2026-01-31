'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MotionCreativePage() {
  const techniques = [
    { technique: 'ICM', shutter: '1/4 - 2 sec' },
    { technique: 'Zoom blur', shutter: '1/2 - 1 sec' },
    { technique: 'Subject motion', shutter: '1/15 - 1/60' },
    { technique: 'Long exposure', shutter: '10+ sec' }
  ];

  const moves = [
    { move: 'Vertical swipe', creates: 'Abstract trees' },
    { move: 'Horizontal pan', creates: 'Streaked horizon' },
    { move: 'Rotation', creates: 'Spiral effect' },
    { move: 'Random', creates: 'Chaotic energy' }
  ];

  const tips = [
    'Use tripod sometimes',
    'Experiment with speeds',
    'Practice the movement',
    'Many attempts needed',
    'ND filter for daylight',
    'Embrace happy accidents',
    'Review during shoot',
    'Post-process creatively'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💨 Motion Creative</h1>
        <p className="text-gray-400 mb-8">Intentional camera movement</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📸 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{t.technique}</span>
                <span className="text-gray-400">{t.shutter}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">🎯 Movements</h2>
            {moves.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{m.move}</span>
                <span className="text-gray-400">{m.creates}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Motion Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}