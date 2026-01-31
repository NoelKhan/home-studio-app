'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AuroraPhotoPage() {
  const settings = [
    { setting: 'Aperture', value: 'f/1.4 - f/2.8' },
    { setting: 'ISO', value: '1600-6400' },
    { setting: 'Shutter', value: '1-15 seconds' },
    { setting: 'Focus', value: 'Manual infinity' },
    { setting: 'White Balance', value: '3500-4000K' }
  ];

  const shutterGuide = [
    { activity: 'Slow/Faint', shutter: '8-15 sec', iso: '3200-6400' },
    { activity: 'Moderate', shutter: '4-8 sec', iso: '1600-3200' },
    { activity: 'Active/Bright', shutter: '1-4 sec', iso: '800-1600' },
    { activity: 'Corona/Fast', shutter: '0.5-2 sec', iso: '1600-3200' }
  ];

  const tips = [
    'Monitor aurora forecasts (Kp index)',
    'Be patient - activity varies',
    'Include foreground for scale',
    'Shorter exposures for detail',
    'Watch for moonlight interaction',
    'Shoot RAW for color flexibility',
    'Layer clothing for cold',
    'Bring hand warmers for batteries'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌌 Aurora Photography</h1>
        <p className="text-gray-400 mb-8">Capture the Northern/Southern Lights</p>

        <h2 className="text-2xl font-bold mb-4">⚡ Shutter by Activity</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {shutterGuide.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4 text-center">
              <h3 className="font-semibold text-green-400">{s.activity}</h3>
              <p className="text-lg text-cyan-400">{s.shutter}</p>
              <p className="text-xs text-gray-400">ISO: {s.iso}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-green-900/50 to-blue-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚙️ Base Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{s.setting}</span>
                <span className="text-yellow-400">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Aurora Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}