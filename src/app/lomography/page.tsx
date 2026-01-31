'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LomographyPage() {
  const cameras = [
    { camera: 'Holga 120', format: '120 film', look: 'Soft, vignette, light leaks' },
    { camera: 'Diana F+', format: '120 film', look: 'Dreamy, soft focus' },
    { camera: 'LC-A+', format: '35mm', look: 'Saturated, vignette' },
    { camera: 'Sprocket Rocket', format: '35mm', look: 'Panoramic with sprockets' },
    { camera: 'Fisheye', format: '35mm', look: '170° fisheye view' }
  ];

  const techniques = [
    { technique: 'Multiple exposures', effect: 'Layered images' },
    { technique: 'Cross processing', effect: 'Weird colors' },
    { technique: 'Redscale', effect: 'Red/orange tones' },
    { technique: 'Light painting', effect: 'Long exposure art' },
    { technique: 'Intentional light leaks', effect: 'Organic flares' }
  ];

  const tips = [
    'Embrace imperfection',
    'Shoot from the hip',
    'Try weird angles',
    'Don\'t think too much',
    'Experiment freely',
    'Stack multiple exposures',
    'Use expired film',
    'Break the rules'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌈 Lomography</h1>
        <p className="text-gray-400 mb-8">Lo-fi experimental film</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📷 Lomo Cameras</h2>
            {cameras.map((c, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-pink-400">{c.camera}</div>
                <div className="text-gray-500">{c.format} • {c.look}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-fuchsia-400">🎨 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-fuchsia-400">{t.technique}</span>
                <span className="text-gray-500">{t.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-fuchsia-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Lomo Philosophy</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}