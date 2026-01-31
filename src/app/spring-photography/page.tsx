'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SpringPhotographyPage() {
  const subjects = [
    { subject: 'Cherry blossoms', timing: 'Early spring' },
    { subject: 'Wildflowers', timing: 'Mid spring' },
    { subject: 'Baby animals', timing: 'Throughout' },
    { subject: 'Rain/storms', timing: 'Variable' }
  ];

  const settings = [
    { condition: 'Overcast', setting: 'f/2.8-5.6 for blooms' },
    { condition: 'Sunny', setting: 'f/8-11 for landscapes' },
    { condition: 'Macro', setting: 'f/8-11, tripod' },
    { condition: 'Rain', setting: 'Fast shutter, protect gear' }
  ];

  const tips = [
    'Check bloom forecasts',
    'Shoot after rain',
    'Use polarizer for colors',
    'Early morning dew shots',
    'Overcast is ideal for flowers',
    'Include context in shots',
    'Look for patterns',
    'Backlight blooms'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌸 Spring Photography</h1>
        <p className="text-gray-400 mb-8">Capture renewal</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">🌷 Spring Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{s.subject}</span>
                <span className="text-gray-400">{s.timing}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">⚙️ Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{s.condition}</span>
                <span className="text-gray-400 text-xs">{s.setting}</span>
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