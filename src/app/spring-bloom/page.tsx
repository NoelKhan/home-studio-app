'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SpringBloomPage() {
  const subjects = [
    { subject: 'Cherry blossoms', timing: 'Early spring' },
    { subject: 'Wildflowers', timing: 'Mid spring' },
    { subject: 'Tulip fields', timing: 'April-May' },
    { subject: 'Orchards', timing: 'Fruit tree blooms' },
    { subject: 'Spring greens', timing: 'Fresh foliage' }
  ];

  const techniques = [
    { tech: 'Shallow DOF', effect: 'Isolate blooms' },
    { tech: 'Overcast', effect: 'Soft, even light' },
    { tech: 'Backlight', effect: 'Petal glow' },
    { tech: 'Low angle', effect: 'Sky background' },
    { tech: 'Macro', effect: 'Pollen, details' }
  ];

  const tips = [
    'Track bloom schedules',
    'Overcast reduces glare',
    'Early morning dew',
    'Wind is the enemy',
    'Diffuser for harsh light',
    'Include pollinators',
    'Fresh vs past-peak',
    'Rain drops on petals'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌸 Spring Bloom Photography</h1>
        <p className="text-gray-400 mb-8">Seasonal renewal</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">🌷 Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{s.subject}</span>
                <span className="text-gray-500">{s.timing}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">📷 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{t.tech}</span>
                <span className="text-gray-500">{t.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-rose-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Spring Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}