'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoFramePage() {
  const styles = [
    { style: 'Gallery', desc: 'Simple, modern' },
    { style: 'Traditional', desc: 'Ornate, classic' },
    { style: 'Float', desc: 'Art floats in frame' },
    { style: 'Box', desc: 'Deep shadow box' },
    { style: 'Frameless', desc: 'Glass only' }
  ];

  const materials = [
    { material: 'Wood', look: 'Warm, classic' },
    { material: 'Metal', look: 'Modern, sleek' },
    { material: 'Composite', look: 'Affordable' },
    { material: 'Acrylic', look: 'Contemporary' }
  ];

  const glass = [
    { type: 'Regular', feature: 'Basic protection' },
    { type: 'Non-glare', feature: 'Reduces reflection' },
    { type: 'UV Protective', feature: 'Prevents fading' },
    { type: 'Museum', feature: 'UV + anti-reflective' }
  ];

  const tips = [
    'Match frame to decor',
    'UV glass worth investment',
    'Mat creates breathing room',
    'Frame size affects impact',
    'Black/white frames versatile',
    'Gallery frames for modern',
    'Wood for warm spaces',
    'Consider wall color'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🖼️ Photo Frame</h1>
        <p className="text-gray-400 mb-8">Framing options for prints</p>

        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🎨 Styles</h2>
            {styles.map((s, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-amber-400">{s.style}:</span>
                <span className="text-gray-400 ml-2">{s.desc}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🪵 Materials</h2>
            {materials.map((m, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-blue-400">{m.material}:</span>
                <span className="text-gray-400 ml-2">{m.look}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🪟 Glass Types</h2>
            {glass.map((g, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-green-400">{g.type}:</span>
                <span className="text-gray-400 ml-2">{g.feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Framing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}