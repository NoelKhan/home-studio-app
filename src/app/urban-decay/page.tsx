'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function UrbanDecayPage() {
  const subjects = [
    { subject: 'Rust/corrosion', approach: 'Textures, colors' },
    { subject: 'Peeling surfaces', approach: 'Layers, patterns' },
    { subject: 'Broken glass', approach: 'Shapes, reflections' },
    { subject: 'Vegetation', approach: 'Nature reclaiming' },
    { subject: 'Graffiti', approach: 'Art on decay' }
  ];

  const techniques = [
    { tech: 'Close-up/macro', effect: 'Detail isolation' },
    { tech: 'Wide context', effect: 'Environmental story' },
    { tech: 'Side light', effect: 'Texture emphasis' },
    { tech: 'HDR', effect: 'Dynamic range' },
    { tech: 'B&W', effect: 'Timeless, gritty' }
  ];

  const tips = [
    'Find beauty in decay',
    'Macro reveals texture',
    'Light raking angles',
    'Color palettes exist',
    'Contrast old/new',
    'Tell stories',
    'Respect locations',
    'Safety awareness'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔧 Urban Decay Photography</h1>
        <p className="text-gray-400 mb-8">Beauty in deterioration</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📷 Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{s.subject}</span>
                <span className="text-gray-500">{s.approach}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">🔧 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{t.tech}</span>
                <span className="text-gray-500">{t.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Decay Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}