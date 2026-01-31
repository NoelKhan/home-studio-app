'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function StreetNightPage() {
  const subjects = [
    { subject: 'Street lamps', creates: 'Pools of light' },
    { subject: 'Store fronts', creates: 'Colorful glow' },
    { subject: 'Car trails', creates: 'Light streaks' },
    { subject: 'Pedestrians', creates: 'Motion, life' },
    { subject: 'Reflections', creates: 'Wet pavement magic' }
  ];

  const settings = [
    { setting: 'ISO', value: '800-3200' },
    { setting: 'Aperture', value: 'f/2.8-f/4 typical' },
    { setting: 'Shutter', value: '1/60s handheld min' },
    { setting: 'Focus', value: 'Manual or center point' },
    { setting: 'WB', value: 'Mixed or auto' }
  ];

  const tips = [
    'Higher ISO is okay',
    'Fast lens helps',
    'Stabilization matters',
    'Rain adds atmosphere',
    'Include people',
    'Mixed light is character',
    'Blue hour transition',
    'Trust your camera'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌃 Street Night Photography</h1>
        <p className="text-gray-400 mb-8">After dark streets</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📷 Night Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{s.subject}</span>
                <span className="text-gray-500">{s.creates}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">⚙️ Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{s.setting}</span>
                <span className="text-gray-500">{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Night Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}