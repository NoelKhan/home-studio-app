'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function JewelryPhotoPage() {
  const challenges = [
    { challenge: 'Reflections', solution: 'Light tent, black cards' },
    { challenge: 'Tiny Details', solution: 'Macro lens, focus stacking' },
    { challenge: 'Metal Glare', solution: 'Diffused light, angle control' },
    { challenge: 'Gemstone Fire', solution: 'Hard light, precise angle' }
  ];

  const setup = [
    { item: 'Light Tent/Box', purpose: 'Even, reflection-free light' },
    { item: 'Macro Lens', purpose: 'Sharp details' },
    { item: 'Tripod', purpose: 'Stability for macro' },
    { item: 'Black/White Acrylic', purpose: 'Clean reflections' },
    { item: 'Bust/Stand', purpose: 'Display presentation' }
  ];

  const settings = [
    { setting: 'Aperture', value: 'f/11-f/16 (sharpness)' },
    { setting: 'ISO', value: '100 (lowest)' },
    { setting: 'Focus', value: 'Manual, stack if needed' },
    { setting: 'White Balance', value: 'Daylight or custom' }
  ];

  const tips = [
    'Clean jewelry thoroughly first',
    'Use mannequin hands for scale',
    'Reflect light cards for control',
    'Show both detail and full piece',
    'Consider 360° spin videos',
    'Retouch dust spots carefully',
    'Match web colors to real piece'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💎 Jewelry Photography</h1>
        <p className="text-gray-400 mb-8">Capture the brilliance of precious pieces</p>

        <h2 className="text-2xl font-bold mb-4">⚡ Common Challenges</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {challenges.map((c, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-red-400">{c.challenge}</h3>
              <p className="text-sm text-green-400">{c.solution}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🎒 Essential Setup</h2>
            {setup.map((s, i) => (
              <div key={i} className="mb-2">
                <span className="text-purple-400 font-semibold">{s.item}</span>
                <p className="text-xs text-gray-400">{s.purpose}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚙️ Camera Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{s.setting}</span>
                <span className="text-yellow-400">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Jewelry Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}