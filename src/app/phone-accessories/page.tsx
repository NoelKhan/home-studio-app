'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhoneAccessoriesPage() {
  const accessories = [
    { item: 'Phone tripod', use: 'Stability, long exposure' },
    { item: 'Clip-on lenses', use: 'Wide, macro, fisheye' },
    { item: 'Gimbal', use: 'Video stabilization' },
    { item: 'External flash', use: 'Better lighting' },
    { item: 'Selfie stick', use: 'Extended reach' }
  ];

  const essential = [
    { item: 'Case with grip', benefit: 'Secure handling' },
    { item: 'Phone mount', benefit: 'Car, bike, desk' },
    { item: 'Portable charger', benefit: 'Extended shooting' },
    { item: 'Cleaning cloth', benefit: 'Clean lens' },
    { item: 'Waterproof pouch', benefit: 'Rain, underwater' }
  ];

  const tips = [
    'Start with tripod',
    'Quality clip lenses',
    'Gimbal for video',
    'Always backup power',
    'Keep lens clean',
    'Remote shutter',
    'External storage',
    'Protective case'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔧 Phone Accessories</h1>
        <p className="text-gray-400 mb-8">Enhance your mobile</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📸 Photo Gear</h2>
            {accessories.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{a.item}</span>
                <span className="text-gray-500">{a.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📋 Essentials</h2>
            {essential.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{e.item}</span>
                <span className="text-gray-500">{e.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Accessory Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}