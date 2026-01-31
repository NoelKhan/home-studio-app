'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SilhouettesPhotoPage() {
  const settings = [
    { setting: 'Meter for', value: 'Background/sky' },
    { setting: 'Exposure comp', value: '-1 to -2 EV' },
    { setting: 'Mode', value: 'Spot metering' },
    { setting: 'Focus', value: 'On subject' }
  ];

  const bestTimes = [
    { when: 'Sunrise/sunset', sky: 'Colorful backdrop' },
    { when: 'Blue hour', sky: 'Deep blue' },
    { when: 'Against windows', sky: 'Indoor silhouette' },
    { when: 'Backlit anytime', sky: 'Bright background' }
  ];

  const tips = [
    'Strong shape required',
    'Separate limbs from body',
    'Profile more recognizable',
    'Clean background',
    'Expose for bright area',
    'Dramatic sky helps',
    'Sunset classic time',
    'Underexpose intentionally'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👤 Silhouettes</h1>
        <p className="text-gray-400 mb-8">Shape without detail</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📷 Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{s.setting}</span>
                <span className="text-gray-400">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">⏰ Best Times</h2>
            {bestTimes.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{b.when}</span>
                <span className="text-gray-400">{b.sky}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Silhouette Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}