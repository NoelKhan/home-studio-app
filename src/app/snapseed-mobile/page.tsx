'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SnapseedMobilePage() {
  const tools = [
    { tool: 'Tune Image', use: 'Basic adjustments' },
    { tool: 'Selective', use: 'Local adjustments' },
    { tool: 'Healing', use: 'Remove objects' },
    { tool: 'Perspective', use: 'Fix distortion' }
  ];

  const filters = [
    { filter: 'HDR Scape', effect: 'Dynamic range' },
    { filter: 'Drama', effect: 'Gritty look' },
    { filter: 'Vintage', effect: 'Film emulation' },
    { filter: 'Grunge', effect: 'Texture overlay' }
  ];

  const tips = [
    'Free and powerful',
    'Stacks edits (revert each)',
    'Double exposure built-in',
    'Export full resolution',
    'Save looks as presets',
    'Use selective adjustment',
    'Healing tool impressive',
    'Portrait mode controls'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📱 Snapseed Mobile</h1>
        <p className="text-gray-400 mb-8">Google&apos;s free editor</p>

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
            <h2 className="text-xl font-bold mb-4 text-emerald-400">🎨 Filters</h2>
            {filters.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{f.filter}</span>
                <span className="text-gray-400">{f.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Snapseed Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}