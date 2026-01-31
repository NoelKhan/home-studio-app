'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DepthLayersPage() {
  const layers = [
    { layer: 'Foreground', role: 'Entry point, context' },
    { layer: 'Middle ground', role: 'Subject usually here' },
    { layer: 'Background', role: 'Environment, setting' }
  ];

  const techniques = [
    { technique: 'Wide aperture', effect: 'Blur layers' },
    { technique: 'Narrow aperture', effect: 'All sharp' },
    { technique: 'Focal length', effect: 'Compress/expand' },
    { technique: 'Overlapping elements', effect: 'Create depth' }
  ];

  const tips = [
    'Include foreground element',
    'Overlap creates depth',
    'Wide angle exaggerates',
    'Telephoto compresses',
    'Leading lines help',
    'Size difference = depth',
    'Atmospheric haze',
    'Color recedes (blue far)'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📊 Depth & Layers</h1>
        <p className="text-gray-400 mb-8">Create dimensional images</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📋 Three Layers</h2>
            {layers.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{l.layer}</span>
                <span className="text-gray-400">{l.role}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📸 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{t.technique}</span>
                <span className="text-gray-400">{t.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Depth Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}