'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MixedMediaPage() {
  const combinations = [
    { media: 'Photo + paint', process: 'Hand-painted prints' },
    { media: 'Photo + collage', process: 'Cut, layer, combine' },
    { media: 'Photo + text', process: 'Typography integration' },
    { media: 'Photo + 3D', process: 'Physical additions' },
    { media: 'Photo + textile', process: 'Embroidery, fabric' }
  ];

  const approaches = [
    { approach: 'Layering', effect: 'Depth, complexity' },
    { approach: 'Tearing/cutting', effect: 'Deconstructed images' },
    { approach: 'Transfers', effect: 'Substrate changes' },
    { approach: 'Assemblage', effect: '3D constructions' },
    { approach: 'Encaustic', effect: 'Wax medium coating' }
  ];

  const tips = [
    'Experiment freely',
    'Combine media thoughtfully',
    'Consider archival quality',
    'Document your process',
    'Start with prints',
    'Layer gradually',
    'Let pieces dry',
    'Protect final work'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎭 Mixed Media</h1>
        <p className="text-gray-400 mb-8">Photo + other media</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-fuchsia-400">🎨 Combinations</h2>
            {combinations.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-fuchsia-400">{c.media}</span>
                <span className="text-gray-500">{c.process}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">🔧 Approaches</h2>
            {approaches.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{a.approach}</span>
                <span className="text-gray-500">{a.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-fuchsia-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Mixed Media Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-fuchsia-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}