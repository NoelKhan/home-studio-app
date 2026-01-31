'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ArchitecturalPhotoPage() {
  const shotTypes = [
    { type: 'Exterior Wide', focus: 'Full building, context' },
    { type: 'Detail', focus: 'Textures, patterns, materials' },
    { type: 'Interior', focus: 'Spaces, light, flow' },
    { type: 'Twilight', focus: 'Interior glow, exterior color' }
  ];

  const techniques = [
    { technique: 'Verticals', desc: 'Keep lines straight, avoid keystoning' },
    { technique: 'Symmetry', desc: 'Center compositions when balanced' },
    { technique: 'Leading Lines', desc: 'Use architecture to guide eye' },
    { technique: 'Bracketing', desc: 'HDR for high contrast interiors' }
  ];

  const gear = [
    { item: 'Tilt-Shift Lens', use: 'Correct perspective distortion' },
    { item: 'Wide Angle (16-35mm)', use: 'Interiors, tight spaces' },
    { item: 'Tripod', use: 'Sharp images, HDR, twilight' },
    { item: 'Bubble Level', use: 'Ensure camera is level' }
  ];

  const tips = [
    'Scout at different times of day',
    'Twilight = "magic hour" for buildings',
    'Remove distractions in post',
    'Level camera precisely',
    'Use Live View grid overlay',
    'Correct lens distortion',
    'Include human for scale'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏛️ Architectural Photography</h1>
        <p className="text-gray-400 mb-8">Capture buildings and structures</p>

        <h2 className="text-2xl font-bold mb-4">📷 Shot Types</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {shotTypes.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{s.type}</h3>
              <p className="text-sm text-gray-400">{s.focus}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">🎯 Key Techniques</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {techniques.map((t, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{t.technique}</h3>
              <p className="text-sm text-gray-400">{t.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🎒 Essential Gear</h2>
            {gear.map((g, i) => (
              <div key={i} className="mb-2">
                <span className="text-cyan-400 font-semibold">{g.item}</span>
                <p className="text-xs text-gray-400">{g.use}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Architecture Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}