'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SmartphoneSettingsPage() {
  const settings = [
    { setting: 'HDR mode', when: 'High contrast scenes' },
    { setting: 'Portrait mode', when: 'Subject isolation' },
    { setting: 'Night mode', when: 'Low light' },
    { setting: 'Pro/Manual', when: 'Full control' },
    { setting: 'RAW/ProRAW', when: 'Post flexibility' }
  ];

  const proSettings = [
    { control: 'ISO', use: '50-100 for quality' },
    { control: 'Shutter speed', use: 'Motion control' },
    { control: 'Focus', use: 'Manual focus lock' },
    { control: 'White balance', use: 'Color temperature' },
    { control: 'Exposure comp', use: 'Brightness adjust' }
  ];

  const tips = [
    'Explore camera settings',
    'Try all modes',
    'Enable RAW if available',
    'Use grid overlay',
    'Enable level',
    'Set highest quality',
    'Learn pro mode',
    'Customize shortcuts'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚙️ Smartphone Settings</h1>
        <p className="text-gray-400 mb-8">Camera configuration</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📷 Shooting Modes</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{s.setting}</span>
                <span className="text-gray-500">{s.when}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🎛️ Pro Mode</h2>
            {proSettings.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{p.control}</span>
                <span className="text-gray-500">{p.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Settings Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}