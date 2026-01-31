'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AndroidPhotoPage() {
  const features = [
    { feature: 'Pro Mode', use: 'Manual controls on most phones' },
    { feature: 'Night Sight (Pixel)', use: 'Best-in-class low light' },
    { feature: 'Expert RAW (Samsung)', use: 'Pro RAW capture' },
    { feature: 'Magic Eraser', use: 'AI object removal' },
    { feature: 'Photo Unblur', use: 'AI sharpening' },
    { feature: 'Astro Mode', use: 'Star photography' }
  ];

  const phones = [
    { phone: 'Google Pixel', strength: 'Computational, Night Sight' },
    { phone: 'Samsung Galaxy S', strength: 'Versatile, zoom, pro mode' },
    { phone: 'OnePlus', strength: 'Hasselblad colors, fast' },
    { phone: 'Sony Xperia', strength: 'Pro controls, Alpha tech' },
    { phone: 'Xiaomi', strength: 'Value, Leica partnership' }
  ];

  const tips = [
    'Use native camera app',
    'Explore Pro/Manual mode',
    'RAW for serious edits',
    'Google Photos backup',
    'Try GCam ports',
    'Samsung Expert RAW app',
    'Pixel: Magic Eraser',
    'Check for updates'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🤖 Android Photography</h1>
        <p className="text-gray-400 mb-8">Android camera guide</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">✨ Key Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{f.feature}</span>
                <span className="text-gray-500">{f.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-lime-400">📱 Top Phones</h2>
            {phones.map((p, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-lime-400">{p.phone}</div>
                <div className="text-gray-500">{p.strength}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-lime-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Android Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}