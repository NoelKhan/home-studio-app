'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AffinityPhotoPage() {
  const benefits = [
    { benefit: 'One-time purchase', price: 'No subscription' },
    { benefit: 'Full featured', level: 'Pro capabilities' },
    { benefit: 'RAW support', level: 'Develop persona' },
    { benefit: 'PSD compatible', level: 'Photoshop files' }
  ];

  const personas = [
    { persona: 'Photo', use: 'Standard editing' },
    { persona: 'Develop', use: 'RAW processing' },
    { persona: 'Liquify', use: 'Distortion tools' },
    { persona: 'Tone mapping', use: 'HDR merging' }
  ];

  const tips = [
    'Learn personas system',
    'Great PS alternative',
    'Supports RAW files',
    'iPad version available',
    'Live filter layers',
    'Focus merge built-in',
    'HDR merge included',
    'Macro recording'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">✨ Affinity Photo</h1>
        <p className="text-gray-400 mb-8">Affordable pro editing</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">💰 Benefits</h2>
            {benefits.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{b.benefit}</span>
                <span className="text-gray-400">{b.price || b.level}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">🎭 Personas</h2>
            {personas.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{p.persona}</span>
                <span className="text-gray-400">{p.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Affinity Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}