'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FireworksPhotoPage() {
  const settings = [
    { setting: 'Mode', value: 'Manual or Bulb' },
    { setting: 'Aperture', value: 'f/8 - f/16' },
    { setting: 'ISO', value: '100-200' },
    { setting: 'Shutter', value: '2-10 seconds' },
    { setting: 'Focus', value: 'Manual, pre-focus' },
    { setting: 'White Balance', value: 'Daylight or Auto' }
  ];

  const techniques = [
    { technique: 'Single Burst', shutter: '2-4 sec', result: 'Clean trails' },
    { technique: 'Multiple Bursts', shutter: '6-10 sec', result: 'Fuller frame' },
    { technique: 'Black Card', shutter: 'Bulb', result: 'Multiple exposures, one frame' },
    { technique: 'Finale', shutter: '1-2 sec', result: 'Avoid overexposure' }
  ];

  const tips = [
    'Scout location early, secure spot',
    'Use tripod and remote trigger',
    'Pre-focus during test bursts',
    'Stop down to avoid overexposure',
    'Include foreground/silhouettes',
    'Watch wind direction for smoke',
    'Shoot RAW for color flexibility',
    'Check exposure after first bursts'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎆 Fireworks Photography</h1>
        <p className="text-gray-400 mb-8">Capture spectacular pyrotechnic displays</p>

        <h2 className="text-2xl font-bold mb-4">🎯 Techniques</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {techniques.map((t, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-orange-400">{t.technique}</h3>
              <p className="text-sm text-cyan-400">Shutter: {t.shutter}</p>
              <p className="text-xs text-gray-400">{t.result}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚙️ Camera Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{s.setting}</span>
                <span className="text-yellow-400">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Fireworks Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}