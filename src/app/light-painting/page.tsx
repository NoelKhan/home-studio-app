'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LightPaintingPage() {
  const tools = [
    { tool: 'LED flashlight', effect: 'Basic light trails' },
    { tool: 'Steel wool', effect: 'Spark showers' },
    { tool: 'Light wands', effect: 'Colorful patterns' },
    { tool: 'Glow sticks', effect: 'Soft color trails' },
    { tool: 'Phone/tablet', effect: 'Image projection' }
  ];

  const settings = [
    { setting: 'Mode', value: 'Manual (M)' },
    { setting: 'Aperture', value: 'f/8-f/11' },
    { setting: 'Shutter', value: '15-30 seconds' },
    { setting: 'ISO', value: '100-400' },
    { setting: 'Focus', value: 'Manual, pre-focus' }
  ];

  const tips = [
    'Complete darkness ideal',
    'Wear dark clothing',
    'Plan your movement',
    'Practice the motion',
    'Keep light moving',
    'Use timer or remote',
    'Multiple exposures okay',
    'Experiment creatively'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">✨ Light Painting</h1>
        <p className="text-gray-400 mb-8">Paint with light in long exposures</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🔦 Light Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{t.tool}</span>
                <span className="text-gray-400">{t.effect}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📷 Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{s.setting}</span>
                <span className="text-gray-400">{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Light Painting Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}