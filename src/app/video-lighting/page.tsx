'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function VideoLightingPage() {
  const setups = [
    { setup: 'Key light', purpose: 'Main illumination', position: '45° front/side' },
    { setup: 'Fill light', purpose: 'Reduce shadows', position: 'Opposite key' },
    { setup: 'Back/rim light', purpose: 'Separation from BG', position: 'Behind subject' },
    { setup: 'Background light', purpose: 'Illuminate backdrop', position: 'On background' }
  ];

  const lights = [
    { type: 'LED panels', pros: 'Daylight/tungsten, cool', price: '$50-500' },
    { type: 'Ring light', pros: 'Even face lighting', price: '$30-150' },
    { type: 'Tube lights', pros: 'RGB, practical effects', price: '$100-300' },
    { type: 'Softbox/diffused', pros: 'Soft, flattering', price: '$50-200' }
  ];

  const tips = [
    'Continuous for video',
    'Match color temperature',
    'Soft light flatters',
    'Avoid mixed sources',
    'Check for flicker',
    'Use ND over closing aperture',
    'Three-point lighting classic',
    'Natural window light free'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💡 Video Lighting</h1>
        <p className="text-gray-400 mb-8">Light for motion</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">🎭 Lighting Setup</h2>
            {setups.map((s, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-yellow-400">{s.setup}</div>
                <div className="text-gray-500">{s.purpose} • {s.position}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🔦 Light Types</h2>
            {lights.map((l, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-amber-400">{l.type}</div>
                <div className="text-gray-500">{l.pros} • {l.price}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Lighting Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}