'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BeautyPhotoPage() {
  const focuses = [
    { focus: 'Skin', details: 'Texture, tone, luminosity' },
    { focus: 'Makeup', details: 'Product application, color' },
    { focus: 'Hair', details: 'Style, shine, movement' },
    { focus: 'Eyes', details: 'Lashes, liner, shadow' },
    { focus: 'Lips', details: 'Color, gloss, shape' }
  ];

  const lighting = [
    { setup: 'Beauty dish', effect: 'Flattering, wraparound' },
    { setup: 'Ring light', effect: 'Even, catch lights' },
    { setup: 'Clamshell', effect: 'Fill shadows under chin' },
    { setup: 'Side light', effect: 'Texture, drama' },
    { setup: 'Large softbox', effect: 'Soft, even' }
  ];

  const tips = [
    'Work with pro MUA',
    'Focus on skin detail',
    'Macro for product shots',
    'Catch lights essential',
    'Subtle retouching',
    'Color accuracy matters',
    'Multiple angles',
    'Detail shots sell products'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💄 Beauty Photography</h1>
        <p className="text-gray-400 mb-8">Cosmetics and skincare</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">🎯 Focus Areas</h2>
            {focuses.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{f.focus}</span>
                <span className="text-gray-500">{f.details}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">💡 Lighting</h2>
            {lighting.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{l.setup}</span>
                <span className="text-gray-500">{l.effect}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Beauty Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-rose-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}