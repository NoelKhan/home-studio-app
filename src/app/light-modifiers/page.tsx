'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LightModifiersPage() {
  const modifiers = [
    { modifier: 'Softbox', effect: 'Soft, even light', size: 'Small to huge', use: 'Portraits, products' },
    { modifier: 'Umbrella', effect: 'Broad, soft light', size: 'Medium to large', use: 'Groups, beginners' },
    { modifier: 'Beauty Dish', effect: 'Contrasty, wrap', size: '16-28 inch', use: 'Fashion, beauty' },
    { modifier: 'Snoot', effect: 'Narrow beam', size: 'Small', use: 'Hair light, accent' },
    { modifier: 'Grid', effect: 'Directional control', size: 'Various', use: 'Any modifier' },
    { modifier: 'Barn Doors', effect: 'Shape light', size: 'Medium', use: 'Flag, direct' }
  ];

  const sizeGuide = [
    { size: 'Small (1-2ft)', result: 'Harder light, more contrast' },
    { size: 'Medium (3-4ft)', result: 'Versatile, good wrap' },
    { size: 'Large (5ft+)', result: 'Very soft, flattering' }
  ];

  const tips = [
    'Bigger modifier = softer light',
    'Closer to subject = softer',
    'Grids add control to any modifier',
    'Diffusion reduces light output',
    'Match modifier to subject size',
    'Inner diffusion + outer = softest'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💡 Light Modifiers</h1>
        <p className="text-gray-400 mb-8">Shape and control your light</p>

        <h2 className="text-2xl font-bold mb-4">🔧 Modifier Types</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {modifiers.map((m, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{m.modifier}</h3>
              <p className="text-sm text-cyan-400">{m.effect}</p>
              <p className="text-xs text-gray-400">Size: {m.size} | {m.use}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📏 Size Effects</h2>
            {sizeGuide.map((s, i) => (
              <div key={i} className="mb-3">
                <span className="text-cyan-400 font-semibold">{s.size}</span>
                <p className="text-sm text-gray-400">{s.result}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Modifier Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}