'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TelescopePhotoPage() {
  const subjects = [
    { subject: 'Planets', technique: 'Video stacking, high FPS' },
    { subject: 'Deep sky objects', technique: 'Long exposure, tracking' },
    { subject: 'Moon', technique: 'Short exposure, mosaic' },
    { subject: 'Sun (filtered)', technique: 'H-alpha, white light' },
    { subject: 'Comets/asteroids', technique: 'Tracking, time series' }
  ];

  const gear = [
    { item: 'EQ mount', purpose: 'Celestial tracking' },
    { item: 'Guidescope', purpose: 'Precise guiding' },
    { item: 'Cooled camera', purpose: 'Low noise, long exposure' },
    { item: 'Filters', purpose: 'Light pollution, narrowband' },
    { item: 'Intervalometer', purpose: 'Automated capture' }
  ];

  const tips = [
    'Polar alignment critical',
    'Focus with Bahtinov mask',
    'Track calibration',
    'Stack many exposures',
    'Dark frames for noise',
    'Flat frames for vignette',
    'Process in stages',
    'Patience essential'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔭 Telescope Astrophotography</h1>
        <p className="text-gray-400 mb-8">Deep space imaging</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">🌌 Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{s.subject}</span>
                <span className="text-gray-500">{s.technique}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🔧 Essential Gear</h2>
            {gear.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{g.item}</span>
                <span className="text-gray-500">{g.purpose}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Telescope Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-indigo-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}