'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MobileAppsPage() {
  const camera = [
    { app: 'ProCamera', platform: 'iOS', feature: 'Manual controls, RAW' },
    { app: 'Halide', platform: 'iOS', feature: 'Focus peaking, RAW' },
    { app: 'Camera+', platform: 'iOS', feature: 'Timer, clarity tool' },
    { app: 'Open Camera', platform: 'Android', feature: 'Free, full manual' },
    { app: 'ProShot', platform: 'Both', feature: 'DSLR-like controls' }
  ];

  const utilities = [
    { app: 'PhotoPills', price: '$10', use: 'Sun/moon planning' },
    { app: 'Sun Surveyor', price: '$10', use: '3D sun position' },
    { app: 'TPE', price: 'Free', use: 'Golden hour times' },
    { app: 'EXIF Viewer', price: 'Free', use: 'Photo metadata' },
    { app: 'Photo Transfer', price: 'Free', use: 'WiFi transfer' }
  ];

  const tips = [
    'Try before you buy',
    'Check update frequency',
    'Read recent reviews',
    'Some have subscriptions',
    'Export to cloud storage',
    'Learn one app well',
    'Combine multiple apps',
    'PhotoPills is essential'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📲 Mobile Apps</h1>
        <p className="text-gray-400 mb-8">Photography apps guide</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📷 Camera Apps</h2>
            {camera.map((a, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-blue-400">{a.app} <span className="text-gray-600">({a.platform})</span></div>
                <div className="text-gray-500">{a.feature}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">🛠️ Utilities</h2>
            {utilities.map((u, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-violet-400">{u.app} <span className="text-gray-600">({u.price})</span></div>
                <div className="text-gray-500">{u.use}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 App Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}