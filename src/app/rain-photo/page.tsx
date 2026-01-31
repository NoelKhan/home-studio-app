'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function RainPhotoPage() {
  const subjects = [
    { subject: 'Rain streaks', technique: 'Backlight, 1/125s-1/250s' },
    { subject: 'Puddle reflections', technique: 'Low angle, city lights' },
    { subject: 'Umbrellas', technique: 'Color, patterns, people' },
    { subject: 'Window drops', technique: 'Macro or bokeh background' },
    { subject: 'Wet surfaces', technique: 'Reflections, textures' }
  ];

  const protection = [
    { item: 'Rain cover', protects: 'Camera and lens' },
    { item: 'Lens hood', protects: 'Front element' },
    { item: 'Weather sealing', protects: 'Body internals' },
    { item: 'Plastic bags', protects: 'Emergency backup' },
    { item: 'Microfiber cloth', protects: 'Wipe drops quickly' }
  ];

  const tips = [
    'Protect your gear',
    'Backlight shows rain',
    'Use flash for drops',
    'Lower shutter for streaks',
    'Higher shutter freezes',
    'Puddles = opportunities',
    'Night + rain = neon',
    'Embrace wet conditions'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌧️ Rain Photography</h1>
        <p className="text-gray-400 mb-8">Wet weather beauty</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📷 Rain Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-blue-400">{s.subject}</div>
                <div className="text-gray-500">{s.technique}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">☔ Gear Protection</h2>
            {protection.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{p.item}</span>
                <span className="text-gray-500">{p.protects}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Rain Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}