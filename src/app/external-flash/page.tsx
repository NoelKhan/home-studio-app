'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ExternalFlashPage() {
  const features = [
    { feature: 'Guide number', meaning: 'Power output' },
    { feature: 'TTL', meaning: 'Auto exposure' },
    { feature: 'HSS', meaning: 'Fast sync' },
    { feature: 'Swivel/tilt', meaning: 'Bounce ability' },
    { feature: 'Wireless', meaning: 'Off-camera use' }
  ];

  const brands = [
    { brand: 'Canon Speedlite', fit: 'Canon cameras' },
    { brand: 'Nikon SB', fit: 'Nikon cameras' },
    { brand: 'Sony HVL', fit: 'Sony cameras' },
    { brand: 'Godox', fit: 'Multi-mount' },
    { brand: 'Profoto', fit: 'Pro quality' }
  ];

  const tips = [
    'Bounce for soft light',
    'Use diffuser outdoors',
    'Learn manual mode',
    'Batteries matter',
    'Avoid direct flash',
    'Second curtain sync',
    'Gel for color match',
    'Off-camera is key'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚡ External Flash</h1>
        <p className="text-gray-400 mb-8">Adding light to your shots</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">📋 Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{f.feature}</span>
                <span className="text-gray-500">{f.meaning}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🏷️ Brands</h2>
            {brands.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{b.brand}</span>
                <span className="text-gray-500">{b.fit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Flash Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}