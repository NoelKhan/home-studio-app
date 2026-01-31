'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function RainPhotographyPage() {
  const subjects = [
    { subject: 'Street reflections', best: 'Night lights' },
    { subject: 'Puddle mirrors', best: 'Low angle' },
    { subject: 'Rain drops', best: 'Macro, windows' },
    { subject: 'Umbrellas', best: 'Colorful, silhouettes' },
    { subject: 'Wet surfaces', best: 'Enhanced colors' }
  ];

  const settings = [
    { setting: 'Fast shutter', value: '1/500+ (freeze drops)' },
    { setting: 'Slow shutter', value: '1/30 (motion blur)' },
    { setting: 'Aperture', value: 'f/2.8-f/5.6' },
    { setting: 'ISO', value: 'Higher for low light' },
    { setting: 'Focus', value: 'Manual for droplets' }
  ];

  const tips = [
    'Rain cover essential',
    'Umbrella one-handed',
    'Reflections everywhere',
    'Night rain = neon',
    'Wet enhances color',
    'People = umbrellas',
    'Post-rain freshness',
    'Moody atmosphere'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌧️ Rain Photography</h1>
        <p className="text-gray-400 mb-8">Wet weather opportunities</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🌧️ Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{s.subject}</span>
                <span className="text-gray-500">{s.best}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">📷 Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{s.setting}</span>
                <span className="text-gray-500">{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Rain Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}