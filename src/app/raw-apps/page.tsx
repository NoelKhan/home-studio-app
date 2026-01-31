'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function RawAppsPage() {
  const iosApps = [
    { app: 'Lightroom Mobile', supports: 'DNG editing' },
    { app: 'Darkroom', supports: 'RAW + ProRAW' },
    { app: 'RAW Power', supports: 'Apple RAW engine' },
    { app: 'Affinity Photo', supports: 'Full RAW support' }
  ];

  const androidApps = [
    { app: 'Lightroom', supports: 'DNG capture/edit' },
    { app: 'Snapseed', supports: 'DNG support' },
    { app: 'Raw Therapee', supports: 'Open source' },
    { app: 'Photo Mate R3', supports: 'RAW viewer' }
  ];

  const tips = [
    'Transfer via wifi',
    'Edit on tablet better',
    'Sync to desktop',
    'Check format support',
    'Storage needs higher',
    'Preview quality varies',
    'Cloud sync helpful',
    'Check export options'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📁 RAW Apps</h1>
        <p className="text-gray-400 mb-8">Mobile RAW processing</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🍎 iOS Apps</h2>
            {iosApps.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{a.app}</span>
                <span className="text-gray-400">{a.supports}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🤖 Android Apps</h2>
            {androidApps.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{a.app}</span>
                <span className="text-gray-400">{a.supports}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-green-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Mobile RAW Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}