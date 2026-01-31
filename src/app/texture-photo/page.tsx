'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TexturePhotoPage() {
  const sources = [
    { source: 'Wood grain', technique: 'Side lighting' },
    { source: 'Rusty metal', technique: 'Close-up macro' },
    { source: 'Fabric weave', technique: 'Flat lay' },
    { source: 'Weathered surfaces', technique: 'Natural light' }
  ];

  const settings = [
    { setting: 'Aperture', value: 'f/8-f/16 for sharpness' },
    { setting: 'Lighting', value: 'Low angle, side light' },
    { setting: 'Focus', value: 'Manual, precise' },
    { setting: 'Lens', value: 'Macro or close-focus' }
  ];

  const tips = [
    'Side lighting is key',
    'Look for patterns',
    'Get close, then closer',
    'Vary your angle',
    'Natural textures everywhere',
    'Post-process contrast',
    'B&W emphasizes texture',
    'Build texture library'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🧱 Texture Photography</h1>
        <p className="text-gray-400 mb-8">Find beauty in surfaces</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📷 Sources</h2>
            {sources.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{s.source}</span>
                <span className="text-gray-400">{s.technique}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">⚙️ Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{s.setting}</span>
                <span className="text-gray-400">{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Texture Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}