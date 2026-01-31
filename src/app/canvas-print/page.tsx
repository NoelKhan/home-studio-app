'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CanvasPrintPage() {
  const options = [
    { option: 'Gallery Wrap', desc: 'Image wraps edges' },
    { option: 'Mirror Wrap', desc: 'Edges mirror image' },
    { option: 'Black/White Edge', desc: 'Solid color edges' },
    { option: 'Float Frame', desc: 'Canvas in frame' },
    { option: 'Traditional Frame', desc: 'With liner' }
  ];

  const sizes = [
    { size: '8x10', use: 'Small accent' },
    { size: '16x20', use: 'Medium display' },
    { size: '24x36', use: 'Statement piece' },
    { size: '30x40+', use: 'Large wall' },
    { size: 'Split/Triptych', use: 'Multi-panel' }
  ];

  const tips = [
    'High resolution required',
    'Consider wrap in composition',
    'Gallery wrap most popular',
    'Float frame looks modern',
    'Canvas softens image',
    'Not ideal for fine detail',
    'Great for landscapes',
    'Mind color shift on canvas'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🖼️ Canvas Print</h1>
        <p className="text-gray-400 mb-8">Stretched canvas artwork</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📋 Wrap Options</h2>
            {options.map((o, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{o.option}</span>
                <span className="text-gray-400">{o.desc}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📏 Popular Sizes</h2>
            {sizes.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{s.size}</span>
                <span className="text-gray-400">{s.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Canvas Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}