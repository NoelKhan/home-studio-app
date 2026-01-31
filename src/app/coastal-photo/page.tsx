'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CoastalPhotoPage() {
  const subjects = [
    { subject: 'Waves', technique: 'Freeze or blur motion' },
    { subject: 'Rock formations', technique: 'Long exposure, texture' },
    { subject: 'Tide pools', technique: 'Macro, reflections' },
    { subject: 'Cliffs', technique: 'Scale, drama, aerials' },
    { subject: 'Beach patterns', technique: 'Sand ripples, debris' }
  ];

  const techniques = [
    { tech: 'Long exposure', effect: 'Smooth/misty water' },
    { tech: 'Fast shutter', effect: 'Freeze splash' },
    { tech: 'ND filters', effect: 'Daylight long exposure' },
    { tech: 'Polarizer', effect: 'Cut glare, see through' },
    { tech: 'Graduated ND', effect: 'Balance sky/water' }
  ];

  const tips = [
    'Check tide times',
    'Wave patterns vary',
    'Salt spray caution',
    'Protect gear always',
    'Golden hour magic',
    'Include foreground',
    'Vary shutter speeds',
    'Clean lens often'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏖️ Coastal Photography</h1>
        <p className="text-gray-400 mb-8">Where land meets sea</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📷 Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{s.subject}</span>
                <span className="text-gray-500">{s.technique}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🔧 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.tech}</span>
                <span className="text-gray-500">{t.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Coastal Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}