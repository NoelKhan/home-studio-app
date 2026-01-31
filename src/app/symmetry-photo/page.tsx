'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SymmetryPhotoPage() {
  const types = [
    { type: 'Horizontal', examples: 'Reflections, horizons' },
    { type: 'Vertical', examples: 'Buildings, faces' },
    { type: 'Radial', examples: 'Flowers, wheels' },
    { type: 'Near-symmetry', examples: 'Intentional break' }
  ];

  const subjects = [
    { subject: 'Architecture', where: 'Facades, interiors' },
    { subject: 'Reflections', where: 'Water, glass' },
    { subject: 'Nature', where: 'Leaves, flowers' },
    { subject: 'Portraits', where: 'Centered faces' }
  ];

  const tips = [
    'Use tripod for precision',
    'Level your camera',
    'Center the axis',
    'Break symmetry for interest',
    'Look for reflections',
    'Architectural interiors',
    'Post-crop to perfect',
    'Guide lines help'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚖️ Symmetry</h1>
        <p className="text-gray-400 mb-8">Balance and harmony</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📐 Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{t.type}</span>
                <span className="text-gray-400">{t.examples}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🔍 Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{s.subject}</span>
                <span className="text-gray-400">{s.where}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Symmetry Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}