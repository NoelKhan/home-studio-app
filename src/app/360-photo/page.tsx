'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function Photo360Page() {
  const gear = [
    { item: 'Insta360', use: 'Consumer 360' },
    { item: 'Ricoh Theta', use: 'Easy workflow' },
    { item: 'DSLR pano head', use: 'High quality' },
    { item: 'PTGui', use: 'Stitching software' }
  ];

  const platforms = [
    { platform: 'Facebook', supports: '360 photos' },
    { platform: 'Google Maps', supports: 'Street View' },
    { platform: 'Kuula', supports: 'Virtual tours' },
    { platform: 'Matterport', supports: '3D spaces' }
  ];

  const tips = [
    'Nadir patch needed',
    'Consistent exposure',
    'Avoid moving objects',
    'Tripod in frame?',
    'Mind the stitch lines',
    'Post in VR-ready format',
    'Consider lighting',
    'Multiple brackets help'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌐 360° Photography</h1>
        <p className="text-gray-400 mb-8">Immersive captures</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📸 Gear</h2>
            {gear.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{g.item}</span>
                <span className="text-gray-400">{g.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🌍 Platforms</h2>
            {platforms.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{p.platform}</span>
                <span className="text-gray-400">{p.supports}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 360° Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}