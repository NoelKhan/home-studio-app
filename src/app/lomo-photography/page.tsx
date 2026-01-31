'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LomoPhotographyPage() {
  const cameras = [
    { camera: 'Holga', character: 'Light leaks, vignette' },
    { camera: 'Diana', character: 'Soft focus, dreamy' },
    { camera: 'LC-A', character: 'Vivid, contrasty' },
    { camera: 'Sprocket Rocket', character: 'Wide, sprockets' },
    { camera: 'La Sardina', character: 'Wide angle, flash' }
  ];

  const aesthetics = [
    { effect: 'Light leaks', how: 'Camera design' },
    { effect: 'Vignetting', how: 'Lens character' },
    { effect: 'Cross-processing', how: 'Wrong chemistry' },
    { effect: 'Multiple exposure', how: 'No frame advance' },
    { effect: 'Saturated color', how: 'Film + processing' }
  ];

  const tips = [
    'Embrace imperfection',
    'Shoot from the hip',
    'Don\'t overthink',
    'Try cross-processing',
    'Multiple exposures',
    'Use expired film',
    'Light leaks = art',
    'Rules don\'t apply'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌈 Lomo Photography</h1>
        <p className="text-gray-400 mb-8">Lo-fi analog style</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-lime-400">📷 Lomo Cameras</h2>
            {cameras.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-lime-400">{c.camera}</span>
                <span className="text-gray-500">{c.character}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">✨ Aesthetics</h2>
            {aesthetics.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{a.effect}</span>
                <span className="text-gray-500">{a.how}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-lime-900/50 to-green-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Lomo Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-lime-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}