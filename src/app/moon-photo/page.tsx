'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MoonPhotoPage() {
  const phases = [
    { phase: 'Full moon', character: 'Bright, flat lighting' },
    { phase: 'Crescent', character: 'Dramatic shadows' },
    { phase: 'Gibbous', character: 'Balanced detail' },
    { phase: 'New moon', character: 'Earthshine possible' },
    { phase: 'Super moon', character: 'Larger, closer' }
  ];

  const settings = [
    { setting: 'Shutter', value: '1/125 - 1/250s' },
    { setting: 'Aperture', value: 'f/8-11' },
    { setting: 'ISO', value: '100-200' },
    { setting: 'Focal length', value: '300mm+' },
    { setting: 'Rule', value: 'Looney 11 rule' }
  ];

  const tips = [
    'Use longest lens',
    'Tripod essential',
    'Expose for highlights',
    'Include foreground',
    'Blue hour composites',
    'Moon rise/set timing',
    'Plan with apps',
    'Focus manually'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌙 Moon Photography</h1>
        <p className="text-gray-400 mb-8">Lunar imaging</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">🌓 Moon Phases</h2>
            {phases.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{p.phase}</span>
                <span className="text-gray-500">{p.character}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📷 Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{s.setting}</span>
                <span className="text-gray-500">{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Moon Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}