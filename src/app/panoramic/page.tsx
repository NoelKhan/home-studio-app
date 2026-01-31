'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PanoramicPage() {
  const types = [
    { type: 'Single row', use: 'Landscapes' },
    { type: 'Multi-row', use: 'High resolution' },
    { type: 'Vertical', use: 'Tall subjects' },
    { type: '360°', use: 'Full environment' },
    { type: 'Tiny planet', use: 'Creative effect' }
  ];

  const settings = [
    { setting: 'Mode', value: 'Manual (locked)' },
    { setting: 'Focus', value: 'Manual, pre-focus' },
    { setting: 'White balance', value: 'Fixed, not auto' },
    { setting: 'Overlap', value: '30-50%' },
    { setting: 'Rotation', value: 'Around nodal point' }
  ];

  const tips = [
    'Lock exposure settings',
    'Manual focus essential',
    'Use tripod and head',
    '30-50% frame overlap',
    'Shoot in portrait mode',
    'Consistent horizon',
    'Avoid moving subjects',
    'Use pano head if possible'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏔️ Panoramic Photography</h1>
        <p className="text-gray-400 mb-8">Wide and expansive views</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📸 Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{t.type}</span>
                <span className="text-gray-400">{t.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📷 Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{s.setting}</span>
                <span className="text-gray-400">{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Panoramic Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}