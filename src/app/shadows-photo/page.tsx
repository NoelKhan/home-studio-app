'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ShadowsPhotoPage() {
  const types = [
    { type: 'Hard shadows', light: 'Small/direct source' },
    { type: 'Soft shadows', light: 'Large/diffused source' },
    { type: 'Long shadows', light: 'Low sun angle' },
    { type: 'Dappled shadows', light: 'Through leaves/blinds' }
  ];

  const uses = [
    { use: 'Create mood', effect: 'Drama, mystery' },
    { use: 'Show form', effect: 'Dimension' },
    { use: 'As subject', effect: 'Shadow portraits' },
    { use: 'Add texture', effect: 'Visual interest' }
  ];

  const tips = [
    'Golden hour shadows',
    'Hard light = defined',
    'Use shadows as subject',
    'B&W emphasizes',
    'Window shadows indoor',
    'Venetian blind effects',
    'Shadow reveals shape',
    'Underexpose for drama'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌑 Shadows</h1>
        <p className="text-gray-400 mb-8">Light&apos;s counterpart</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-gray-300">📋 Shadow Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-gray-300">{t.type}</span>
                <span className="text-gray-400">{t.light}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🎨 Uses</h2>
            {uses.map((u, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{u.use}</span>
                <span className="text-gray-400">{u.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-800 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Shadow Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}