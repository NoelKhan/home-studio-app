'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DJICamerasPage() {
  const models = [
    { model: 'Osmo Pocket 3', tier: 'Pocket gimbal' },
    { model: 'Osmo Action 4', tier: 'Action camera' },
    { model: 'DJI Mic 2', tier: 'Wireless audio' },
    { model: 'Mavic 3 Pro', tier: 'Pro drone' },
    { model: 'Mini 4 Pro', tier: 'Compact drone' }
  ];

  const features = [
    { feature: 'Gimbal stabilization', benefit: 'Smooth footage' },
    { feature: 'D-Log M', benefit: 'Pro color' },
    { feature: 'ActiveTrack', benefit: 'Subject following' },
    { feature: 'Hasselblad color', benefit: 'Natural tones' },
    { feature: 'Obstacle sensing', benefit: 'Safe flight' }
  ];

  const tips = [
    'Register drones',
    'Check regulations',
    'Practice in open areas',
    'Wind affects stability',
    'Calibrate regularly',
    'Backup SD cards',
    'Insurance recommended',
    'Respect no-fly zones'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 DJI Cameras</h1>
        <p className="text-gray-400 mb-8">Aerial and stabilized imaging</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📸 Products</h2>
            {models.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{m.model}</span>
                <span className="text-gray-500">{m.tier}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">✨ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{f.feature}</span>
                <span className="text-gray-500">{f.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 DJI Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}