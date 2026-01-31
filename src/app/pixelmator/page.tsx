'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PixelmatorPage() {
  const features = [
    { feature: 'ML Enhance', quality: 'One-click fix' },
    { feature: 'RAW support', quality: 'Apple RAW' },
    { feature: 'Layers', quality: 'Full support' },
    { feature: 'Repair tool', quality: 'ML-powered' }
  ];

  const apps = [
    { app: 'Pixelmator Pro', platform: 'Mac ($50)' },
    { app: 'Pixelmator iPad', platform: 'iPad ($9)' },
    { app: 'Photomator', platform: 'Photo editor' },
    { app: 'One-time', platform: 'No subscription!' }
  ];

  const tips = [
    'Mac-native, fast',
    'Apple Silicon optimized',
    'Machine learning built-in',
    'Clean interface',
    'iCloud sync',
    'Affordable one-time',
    'Great for Mac users',
    'No Windows version'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🍎 Pixelmator</h1>
        <p className="text-gray-400 mb-8">Mac-native photo editor</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">⭐ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{f.feature}</span>
                <span className="text-gray-400">{f.quality}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-sky-400">📱 Apps</h2>
            {apps.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-sky-400">{a.app}</span>
                <span className="text-gray-400">{a.platform}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-sky-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Pixelmator Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}