'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PrimeLensesPage() {
  const advantages = [
    { advantage: 'Wider apertures', benefit: 'More light, bokeh' },
    { advantage: 'Sharpness', benefit: 'Optimized design' },
    { advantage: 'Size/weight', benefit: 'Compact, light' },
    { advantage: 'Character', benefit: 'Unique rendering' },
    { advantage: 'Cost', benefit: 'Better value' }
  ];

  const popular = [
    { focal: '24mm', use: 'Environmental, wide' },
    { focal: '35mm', use: 'Street, documentary' },
    { focal: '50mm', use: 'Standard, versatile' },
    { focal: '85mm', use: 'Portrait, headshots' },
    { focal: '135mm', use: 'Tight portrait, events' }
  ];

  const tips = [
    'Zoom with your feet',
    'Learn one focal length',
    'f/1.8 great value',
    'f/1.4 extra stop',
    'f/1.2 premium bokeh',
    'Manual focus options',
    'Weight advantage',
    'Creative constraint'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔭 Prime Lenses</h1>
        <p className="text-gray-400 mb-8">Fixed focal length excellence</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">✅ Advantages</h2>
            {advantages.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{a.advantage}</span>
                <span className="text-gray-500">{a.benefit}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📐 Popular Focals</h2>
            {popular.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{p.focal}</span>
                <span className="text-gray-500">{p.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Prime Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}