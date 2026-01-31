'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ReflectorGuidePage() {
  const surfaces = [
    { surface: 'White', effect: 'Soft fill, subtle', intensity: 'Low', use: 'Natural look' },
    { surface: 'Silver', effect: 'Bright, contrasty', intensity: 'High', use: 'Strong fill' },
    { surface: 'Gold', effect: 'Warm tones', intensity: 'Medium', use: 'Golden hour look' },
    { surface: 'Black', effect: 'Absorbs light', intensity: 'N/A', use: 'Add shadows' },
    { surface: 'Translucent', effect: 'Diffuses light', intensity: 'Soft', use: 'Overhead sun' }
  ];

  const techniques = [
    { technique: 'Fill from below', result: 'Reduces shadows under eyes/chin' },
    { technique: 'Side fill', result: 'Opens up shadows on face' },
    { technique: 'Backlight bounce', result: 'Rim light on hair' },
    { technique: 'Overhead diffusion', result: 'Soft overhead light' }
  ];

  const tips = [
    '5-in-1 reflectors most versatile',
    'Angle reflector to bounce light to subject',
    'Larger reflectors = softer light',
    'Use assistant or stand to hold',
    'Watch for color casts from surroundings',
    'White foam board works as DIY reflector'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🪞 Reflector Guide</h1>
        <p className="text-gray-400 mb-8">Bounce and shape natural light</p>

        <h2 className="text-2xl font-bold mb-4">🎨 Reflector Surfaces</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {surfaces.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{s.surface}</h3>
              <p className="text-sm text-cyan-400">{s.effect}</p>
              <p className="text-xs text-gray-400">Intensity: {s.intensity} | {s.use}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🎯 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="mb-3">
                <span className="text-cyan-400 font-semibold">{t.technique}</span>
                <p className="text-sm text-gray-400">{t.result}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Reflector Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}