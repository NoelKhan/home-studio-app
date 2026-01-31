'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ModernArchitecturePage() {
  const elements = [
    { element: 'Glass/steel', approach: 'Reflections, lines' },
    { element: 'Geometric forms', approach: 'Patterns, shapes' },
    { element: 'Minimalism', approach: 'Clean composition' },
    { element: 'Scale', approach: 'Human elements, comparison' },
    { element: 'Materials', approach: 'Texture contrast' }
  ];

  const techniques = [
    { tech: 'Abstract', effect: 'Isolate patterns' },
    { tech: 'Symmetry', effect: 'Geometric perfection' },
    { tech: 'B&W', effect: 'Form over color' },
    { tech: 'Wide angle', effect: 'Dramatic perspective' },
    { tech: 'Night', effect: 'Illuminated facades' }
  ];

  const tips = [
    'Embrace abstracts',
    'Look for reflections',
    'Contrast old + new',
    'Blue hour exteriors',
    'Try B&W processing',
    'Find unique angles',
    'Include human scale',
    'Geometry is key'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏗️ Modern Architecture</h1>
        <p className="text-gray-400 mb-8">Contemporary design</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📷 Key Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{e.element}</span>
                <span className="text-gray-500">{e.approach}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🔧 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.tech}</span>
                <span className="text-gray-500">{t.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Modern Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}