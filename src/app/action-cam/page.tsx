'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ActionCamPage() {
  const cameras = [
    { camera: 'GoPro Hero', strength: 'Versatile, ecosystem' },
    { camera: 'DJI Action', strength: 'Stabilization, quality' },
    { camera: 'Insta360', strength: '360° options' },
    { camera: 'Sony Action Cam', strength: 'Sensor quality' }
  ];

  const mounts = [
    { mount: 'Helmet', use: 'POV perspective' },
    { mount: 'Chest harness', use: 'Stable body view' },
    { mount: 'Handlebar/pole', use: 'Equipment mounted' },
    { mount: 'Bite mount', use: 'Head tracking' },
    { mount: 'Drone attachment', use: 'Aerial follow' }
  ];

  const tips = [
    'Clean lens always',
    'Check battery life',
    'Test mounts securely',
    'Wide angle distortion',
    'Frame rate for use',
    'Consider stabilization',
    'Audio limitations',
    'Backup footage often'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📹 Action Camera Photography</h1>
        <p className="text-gray-400 mb-8">POV and mounting</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📷 Camera Options</h2>
            {cameras.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{c.camera}</span>
                <span className="text-gray-500">{c.strength}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">🔧 Mount Types</h2>
            {mounts.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{m.mount}</span>
                <span className="text-gray-500">{m.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Action Cam Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}