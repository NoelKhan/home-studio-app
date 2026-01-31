'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ClothingPhotoPage() {
  const presentations = [
    { style: 'Flat Lay', best: 'T-shirts, folded items', pros: 'Consistent, scalable' },
    { style: 'Mannequin', best: 'Dresses, jackets', pros: 'Shows shape' },
    { style: 'Ghost/Invisible', best: 'Premium look', pros: 'Professional, no distractions' },
    { style: 'On Model', best: 'Lifestyle, fit', pros: 'Shows movement, scale' },
    { style: 'Hanger', best: 'Quick shoots', pros: 'Fast, easy' }
  ];

  const preparation = [
    { step: 'Steam/Iron', why: 'Remove all wrinkles' },
    { step: 'Lint Roll', why: 'Remove debris' },
    { step: 'Style Clips', why: 'Perfect fit on mannequin' },
    { step: 'Pin Back', why: 'Tailored look from front' }
  ];

  const tips = [
    'Steam every garment thoroughly',
    'Use clips to create perfect fit',
    'Shoot front, back, and details',
    'Consistent mannequin position',
    'Natural poses for models',
    'Match lighting to brand mood',
    'Show fabric texture in details',
    'Color accuracy is critical'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👔 Clothing Photography</h1>
        <p className="text-gray-400 mb-8">Present apparel professionally</p>

        <h2 className="text-2xl font-bold mb-4">🎨 Presentation Styles</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {presentations.map((p, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{p.style}</h3>
              <p className="text-sm text-cyan-400">Best: {p.best}</p>
              <p className="text-xs text-gray-400">{p.pros}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🧹 Preparation Steps</h2>
            {preparation.map((p, i) => (
              <div key={i} className="mb-2">
                <span className="text-purple-400 font-semibold">{p.step}</span>
                <p className="text-xs text-gray-400">{p.why}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Clothing Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}