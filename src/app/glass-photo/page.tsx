'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function GlassPhotoPage() {
  const techniques = [
    { technique: 'Dark Field', effect: 'Glowing edges, dramatic', setup: 'Black background, edge light' },
    { technique: 'Light Field', effect: 'Clean, commercial', setup: 'White background, diffused' },
    { technique: 'Gradient', effect: 'Depth, dimension', setup: 'Graduated background' },
    { technique: 'Backlit', effect: 'Transparency shown', setup: 'Light behind subject' }
  ];

  const challenges = [
    { problem: 'Reflections', fix: 'Control with black cards' },
    { problem: 'Fingerprints', fix: 'Gloves, final clean' },
    { problem: 'Transparency', fix: 'Background affects look' },
    { problem: 'Hot Spots', fix: 'Larger light source' }
  ];

  const tips = [
    'Use large, soft light sources',
    'Black cards control reflections',
    'White cards add highlights',
    'Background affects glass appearance',
    'Clean obsessively',
    'Use spray for condensation effect',
    'Consider liquid color for interest',
    'Focus stack for full sharpness'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🥃 Glass Photography</h1>
        <p className="text-gray-400 mb-8">Master transparent subjects</p>

        <h2 className="text-2xl font-bold mb-4">💡 Lighting Techniques</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {techniques.map((t, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-cyan-400">{t.technique}</h3>
              <p className="text-sm text-gray-400">{t.effect}</p>
              <p className="text-xs text-purple-400">{t.setup}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚡ Common Challenges</h2>
            {challenges.map((c, i) => (
              <div key={i} className="mb-2">
                <span className="text-red-400 font-semibold">{c.problem}</span>
                <p className="text-xs text-green-400">{c.fix}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Glass Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}