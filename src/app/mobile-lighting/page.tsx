'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MobileLightingPage() {
  const natural = [
    { light: 'Window light', quality: 'Soft, directional' },
    { light: 'Open shade', quality: 'Even, flattering' },
    { light: 'Golden hour', quality: 'Warm, magical' },
    { light: 'Overcast', quality: 'Soft, no shadows' },
    { light: 'Backlight', quality: 'Dramatic, silhouettes' }
  ];

  const artificial = [
    { source: 'Ring light', use: 'Even face lighting' },
    { source: 'LED panels', use: 'Portable fill' },
    { source: 'Phone flash', use: 'Last resort' },
    { source: 'Screen light', use: 'Soft fill' },
    { source: 'Street lights', use: 'Night atmosphere' }
  ];

  const tips = [
    'Face window light',
    'Avoid harsh sun',
    'Tap to expose',
    'Use HDR mode',
    'Night mode helps',
    'Ring light for video',
    'Avoid mixed lighting',
    'Edit exposure after'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💡 Mobile Lighting</h1>
        <p className="text-gray-400 mb-8">Light for phones</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">☀️ Natural Light</h2>
            {natural.map((n, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{n.light}</span>
                <span className="text-gray-500">{n.quality}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">💡 Artificial</h2>
            {artificial.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{a.source}</span>
                <span className="text-gray-500">{a.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Lighting Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}