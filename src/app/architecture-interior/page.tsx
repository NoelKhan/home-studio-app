'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ArchitectureInteriorPage() {
  const techniques = [
    { tech: 'Wide angle', range: '16-35mm', use: 'Full room context' },
    { tech: 'Tilt-shift', range: '24mm TS', use: 'Correct verticals' },
    { tech: 'HDR brackets', range: '±2 EV', use: 'Window/interior balance' },
    { tech: 'Flash fill', range: 'Off-camera', use: 'Balance lighting' },
    { tech: 'Light painting', range: 'Long exposure', use: 'Even illumination' }
  ];

  const composition = [
    { rule: 'One-point perspective', effect: 'Depth, drama' },
    { rule: 'Two-point perspective', effect: 'Dynamic, corners' },
    { rule: 'Vertical lines', effect: 'Must be straight' },
    { rule: 'Lead-in lines', effect: 'Guide the eye' },
    { rule: 'Symmetry', effect: 'Balance, formal' }
  ];

  const tips = [
    'Level your tripod',
    'Correct verticals',
    'Remove clutter',
    'Style the space',
    'Turn on all lights',
    'Bracket exposures',
    'Scout at different times',
    'Details + wide shots'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏢 Architecture & Interiors</h1>
        <p className="text-gray-400 mb-8">Spaces and structures</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-sky-400">📷 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-sky-400">{t.tech}: {t.range}</div>
                <div className="text-gray-500">{t.use}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📐 Composition</h2>
            {composition.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{c.rule}</span>
                <span className="text-gray-500">{c.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-sky-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Architecture Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-sky-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}