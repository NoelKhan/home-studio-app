'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DodgeBurnPage() {
  const techniques = [
    { technique: 'Gray layer method', use: 'Non-destructive' },
    { technique: 'Curves layers', use: 'Precise control' },
    { technique: 'Brush tool direct', use: 'Quick edits' },
    { technique: 'Luminosity selection', use: 'Tonal targeting' }
  ];

  const settings = [
    { setting: 'Brush opacity', value: '5-15%' },
    { setting: 'Flow', value: '20-50%' },
    { setting: 'Hardness', value: '0%' },
    { setting: 'Blend mode', value: 'Soft light' }
  ];

  const uses = [
    'Sculpt facial features',
    'Add dimension to muscles',
    'Brighten eyes',
    'Define jawlines',
    'Create depth',
    'Highlight cheekbones',
    'Slim areas subtly',
    'Add catch lights'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎨 Dodge & Burn</h1>
        <p className="text-gray-400 mb-8">Sculpt with light and shadow</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">🖌️ Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{t.technique}</span>
                <span className="text-gray-400">{t.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">⚙️ Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{s.setting}</span>
                <span className="text-gray-400">{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Common Uses</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {uses.map((u, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{u}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}