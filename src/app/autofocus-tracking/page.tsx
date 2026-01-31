'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AutofocusTrackingPage() {
  const modes = [
    { mode: 'AI Servo / AF-C', use: 'Moving subjects' },
    { mode: 'Zone AF', use: 'Predictable movement' },
    { mode: 'Expand AF point', use: 'Small subjects' },
    { mode: 'Face/Eye detect', use: 'Portraits, team' },
    { mode: 'Wide area', use: 'Erratic movement' }
  ];

  const settings = [
    { setting: 'Tracking sensitivity', adjust: 'Lower for consistent' },
    { setting: 'Accel/Decel tracking', adjust: 'Speed changes' },
    { setting: 'AF point switching', adjust: 'Erratic = faster' },
    { setting: 'Initial AF point', adjust: 'Center or custom' },
    { setting: 'Subject detection', adjust: 'On for supported' }
  ];

  const tips = [
    'Use continuous AF',
    'Match zone to sport',
    'Pre-focus on zones',
    'Customize AF cases',
    'Track through obstacles',
    'Eye AF when available',
    'Test and adjust',
    'Know camera limits'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎯 Autofocus Tracking</h1>
        <p className="text-gray-400 mb-8">Lock on subjects</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">📋 AF Modes</h2>
            {modes.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{m.mode}</span>
                <span className="text-gray-500">{m.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">⚙️ Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{s.setting}</span>
                <span className="text-gray-500">{s.adjust}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Tracking Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-rose-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}