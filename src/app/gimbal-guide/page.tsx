'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function GimbalGuidePage() {
  const gimbalTypes = [
    { type: 'Handheld', use: 'Run and gun, walking', weight: 'Light to medium' },
    { type: 'Vehicle Mount', use: 'Car/bike shots', weight: 'Heavy duty' },
    { type: 'Wearable', use: 'POV, action sports', weight: 'Light' }
  ];

  const features = [
    { feature: 'Payload Capacity', note: 'Must exceed your setup weight' },
    { feature: 'Battery Life', note: '8-12 hours ideal' },
    { feature: 'Axis Lock', note: 'Helpful for transport' },
    { feature: 'Follow Modes', note: 'Pan, tilt, lock options' },
    { feature: 'App Control', note: 'Remote operation' }
  ];

  const techniques = [
    { technique: 'Walking Shot', tip: 'Ninja walk, bent knees' },
    { technique: 'Low Mode', tip: 'Invert for ground level' },
    { technique: 'Underslung', tip: 'Natural walking motion' },
    { technique: 'Crane Move', tip: 'Raise/lower smoothly' }
  ];

  const tips = [
    'Balance gimbal perfectly before use',
    'Calibrate motors regularly',
    'Use lowest power mode possible',
    'Add counterweight for heavy lenses',
    'Practice smooth movements',
    'Keep batteries charged'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎬 Gimbal Guide</h1>
        <p className="text-gray-400 mb-8">Stabilize your video footage</p>

        <h2 className="text-2xl font-bold mb-4">🔧 Gimbal Types</h2>
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {gimbalTypes.map((g, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{g.type}</h3>
              <p className="text-sm text-gray-400">{g.use}</p>
              <p className="text-xs text-cyan-400">Weight: {g.weight}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚙️ Key Features</h2>
            {features.map((f, i) => (
              <div key={i} className="mb-2">
                <span className="text-cyan-400 text-sm">{f.feature}</span>
                <p className="text-xs text-gray-400">{f.note}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🎯 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="mb-2">
                <span className="text-yellow-400 text-sm">{t.technique}</span>
                <p className="text-xs text-gray-400">{t.tip}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Gimbal Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-xs mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}