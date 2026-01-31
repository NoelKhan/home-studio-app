'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ThirdPartyLensesPage() {
  const brands = [
    { brand: 'Sigma', strength: 'Art line excellence' },
    { brand: 'Tamron', strength: 'Value zooms' },
    { brand: 'Samyang/Rokinon', strength: 'Budget primes' },
    { brand: 'Tokina', strength: 'Wide angle value' },
    { brand: 'Viltrox', strength: 'AF budget primes' }
  ];

  const advantages = [
    { advantage: 'Price', benefit: 'Lower cost' },
    { advantage: 'Innovation', benefit: 'Unique designs' },
    { advantage: 'Value', benefit: 'More for money' },
    { advantage: 'Options', benefit: 'More choices' },
    { advantage: 'Quality', benefit: 'Often excellent' }
  ];

  const tips = [
    'Research compatibility',
    'Check AF performance',
    'Firmware updates important',
    'Read reviews carefully',
    'Test before committing',
    'Consider warranty',
    'Sigma Art = Pro quality',
    'Great alternatives exist'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔭 Third-Party Lenses</h1>
        <p className="text-gray-400 mb-8">Alternative options</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-lime-400">🏢 Major Brands</h2>
            {brands.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-lime-400">{b.brand}</span>
                <span className="text-gray-500">{b.strength}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">✅ Advantages</h2>
            {advantages.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{a.advantage}</span>
                <span className="text-gray-500">{a.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-lime-900/50 to-green-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Third-Party Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-lime-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}