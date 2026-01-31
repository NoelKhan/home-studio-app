'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BodyCapsPage() {
  const mounts = [
    { mount: 'Canon EF/EF-S', brand: 'Canon DSLR' },
    { mount: 'Canon RF', brand: 'Canon Mirrorless' },
    { mount: 'Nikon F', brand: 'Nikon DSLR' },
    { mount: 'Nikon Z', brand: 'Nikon Mirrorless' },
    { mount: 'Sony E/FE', brand: 'Sony Mirrorless' }
  ];

  const whyUse = [
    'Prevents dust on sensor',
    'Protects mirror/shutter',
    'Blocks light',
    'Protects contacts',
    'Professional practice'
  ];

  const tips = [
    'Always cap body when no lens',
    'Keep cap with body',
    'Use OEM for best fit',
    'Clean cap occasionally',
    'Have spare caps',
    'Cap in clean environment',
    'Don\'t leave body open',
    'Store capped always'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚫ Body Caps</h1>
        <p className="text-gray-400 mb-8">Protect camera body mount</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📸 Mount Types</h2>
            {mounts.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{m.mount}</span>
                <span className="text-gray-400">{m.brand}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">✅ Why Use</h2>
            {whyUse.map((w, i) => (
              <div key={i} className="flex gap-2 text-sm mb-2">
                <span className="text-cyan-400">•</span>{w}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Body Cap Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}