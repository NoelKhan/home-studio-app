'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function HealingClonePage() {
  const tools = [
    { tool: 'Healing brush', use: 'Texture matching' },
    { tool: 'Spot healing', use: 'Quick fixes' },
    { tool: 'Clone stamp', use: 'Exact copy' },
    { tool: 'Content-aware', use: 'AI fill' }
  ];

  const settings = [
    { setting: 'Sample', value: 'Current & below' },
    { setting: 'Mode', value: 'Normal' },
    { setting: 'Hardness', value: '50-90%' },
    { setting: 'Opacity', value: '100%' }
  ];

  const tips = [
    'Alt/Option to sample',
    'Match texture direction',
    'Vary sample points',
    'Small brush for detail',
    'Clone on new layer',
    'Check edges carefully',
    'Zoom in for precision',
    'Healing for skin'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🩹 Healing & Clone</h1>
        <p className="text-gray-400 mb-8">Remove imperfections</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🛠️ Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{t.tool}</span>
                <span className="text-gray-400">{t.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">⚙️ Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{s.setting}</span>
                <span className="text-gray-400">{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Technique Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}