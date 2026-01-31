'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function StarTrailsPage() {
  const methods = [
    { method: 'Single Long Exposure', time: '30+ min', pros: 'Simple', cons: 'Noise, battery' },
    { method: 'Stacked Exposures', time: '30 sec each', pros: 'Less noise, flexible', cons: 'Post-processing' }
  ];

  const settings = [
    { setting: 'Aperture', value: 'f/2.8 - f/4' },
    { setting: 'ISO', value: '400-1600' },
    { setting: 'Shutter', value: '20-30 sec per frame' },
    { setting: 'Interval', value: '1-2 sec gap' },
    { setting: 'Total Frames', value: '100-300+' },
    { setting: 'Focus', value: 'Manual, infinity' }
  ];

  const software = [
    { name: 'StarStaX', cost: 'Free' },
    { name: 'Photoshop', cost: 'Paid' },
    { name: 'Sequator', cost: 'Free' },
    { name: 'GIMP', cost: 'Free' }
  ];

  const tips = [
    'Point at Polaris for circular trails',
    'Include interesting foreground',
    'Shoot on moonless nights',
    'Use intervalometer for consistency',
    'Check for airplane gaps',
    'Total time = trail length'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌟 Star Trails</h1>
        <p className="text-gray-400 mb-8">Capture the rotation of Earth</p>

        <h2 className="text-2xl font-bold mb-4">🔧 Methods</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {methods.map((m, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{m.method}</h3>
              <p className="text-sm text-cyan-400">Time: {m.time}</p>
              <p className="text-xs text-green-400">+ {m.pros}</p>
              <p className="text-xs text-red-400">- {m.cons}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚙️ Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{s.setting}</span>
                <span className="text-yellow-400">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🛠️ Stacking Software</h2>
            {software.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{s.name}</span>
                <span className="text-green-400">{s.cost}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Star Trail Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}