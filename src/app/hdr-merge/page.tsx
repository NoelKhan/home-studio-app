'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function HdrMergePage() {
  const brackets = [
    { range: 'Low DR scene', brackets: '3 shots (±2 EV)' },
    { range: 'Medium DR', brackets: '5 shots (±2 EV)' },
    { range: 'High DR', brackets: '7-9 shots' },
    { range: 'Interiors', brackets: '5-7 shots' }
  ];

  const software = [
    { app: 'Lightroom', style: 'Natural' },
    { app: 'Photomatix', style: 'Creative' },
    { app: 'Aurora HDR', style: 'AI-powered' },
    { app: 'Photoshop', style: 'Manual control' }
  ];

  const tips = [
    'Use tripod always',
    'AEB mode (auto bracket)',
    'Avoid ghosting',
    'Don\'t over-process',
    'Tone map carefully',
    'Natural > surreal',
    'Check for halos',
    'Deghost moving objects'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌅 HDR Merge</h1>
        <p className="text-gray-400 mb-8">High dynamic range</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">📸 Bracketing</h2>
            {brackets.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{b.range}</span>
                <span className="text-gray-400">{b.brackets}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">💻 Software</h2>
            {software.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{s.app}</span>
                <span className="text-gray-400">{s.style}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 HDR Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}