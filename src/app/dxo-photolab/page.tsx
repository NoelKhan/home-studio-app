'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DxoPhotolabPage() {
  const features = [
    { feature: 'DeepPRIME XD', quality: 'Best denoising' },
    { feature: 'Lens profiles', quality: '70,000+ lenses' },
    { feature: 'Optical corrections', quality: 'DxO database' },
    { feature: 'U Point', quality: 'Local adjustments' }
  ];

  const pricing = [
    { plan: 'Essential', price: '$139' },
    { plan: 'Elite', price: '$219' },
    { plan: 'FilmPack', price: 'Extra $139' },
    { plan: 'ViewPoint', price: 'Extra $79' }
  ];

  const tips = [
    'DeepPRIME is amazing',
    'High ISO rescue',
    'Lens corrections auto',
    'One-time purchase',
    'Optical module library',
    'Export to PS/LR',
    'Elite has more features',
    'Night/astro shooters love it'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔬 DxO PhotoLab</h1>
        <p className="text-gray-400 mb-8">Science-based RAW editor</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">⭐ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{f.feature}</span>
                <span className="text-gray-400">{f.quality}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">💰 Pricing</h2>
            {pricing.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{p.plan}</span>
                <span className="text-gray-400">{p.price}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 DxO Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}