'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function GraffitiPhotoPage() {
  const approaches = [
    { approach: 'Documentary', style: 'Context, full wall' },
    { approach: 'Detail', style: 'Close-up artistry' },
    { approach: 'Portrait', style: 'Artist at work' },
    { approach: 'Environmental', style: 'Urban context' },
    { approach: 'Abstract', style: 'Colors, patterns' }
  ];

  const techniques = [
    { tech: 'Straight-on', effect: 'Minimize distortion' },
    { tech: 'Angled', effect: 'Depth, context' },
    { tech: 'Night + flash', effect: 'Dramatic reveal' },
    { tech: 'People walking by', effect: 'Scale, life' },
    { tech: 'Reflection', effect: 'Puddle mirrors' }
  ];

  const tips = [
    'Photograph legally',
    'Credit artists when known',
    'Shoot straight to reduce distortion',
    'Return at different times',
    'Works may be covered',
    'Include scale reference',
    'Explore neighborhoods',
    'Document the ephemeral'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎨 Graffiti Photography</h1>
        <p className="text-gray-400 mb-8">Street art documentation</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">📷 Approaches</h2>
            {approaches.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{a.approach}</span>
                <span className="text-gray-500">{a.style}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">🔧 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{t.tech}</span>
                <span className="text-gray-500">{t.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Graffiti Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-rose-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}