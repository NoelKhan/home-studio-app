'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function VideoStabilizationPage() {
  const methods = [
    { method: 'Tripod', pros: 'Rock solid', cons: 'Static only' },
    { method: 'Gimbal', pros: 'Smooth motion', cons: 'Learning curve' },
    { method: 'Steadicam', pros: 'Professional', cons: 'Expensive, heavy' },
    { method: 'IBIS', pros: 'Built-in', cons: 'Limited' },
    { method: 'Post-stabilize', pros: 'Fix in edit', cons: 'Quality loss' }
  ];

  const techniques = [
    { tech: 'Ninja walk', effect: 'Smooth handheld' },
    { tech: 'Wide angle', effect: 'Hides shake' },
    { tech: 'Two hands', effect: 'Better stability' },
    { tech: 'Breathing', effect: 'Steady body' },
    { tech: 'Lean on surfaces', effect: 'Added support' }
  ];

  const tips = [
    'Tripod for static',
    'Gimbal for movement',
    'Wide lens hides shake',
    'Hold breath for shot',
    'Use both hands',
    'Stabilize in post',
    'IBIS helps handheld',
    'Practice smooth moves'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📹 Video Stabilization</h1>
        <p className="text-gray-400 mb-8">Smooth footage</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🔧 Methods</h2>
            {methods.map((m, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-purple-400">{m.method}</div>
                <div className="text-gray-500">+ {m.pros} | - {m.cons}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">🎬 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{t.tech}</span>
                <span className="text-gray-500">{t.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Stabilization Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}