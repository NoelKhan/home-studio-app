'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ExposureXPage() {
  const features = [
    { feature: 'Film presets', quality: '500+ films' },
    { feature: 'DAM', quality: 'Asset management' },
    { feature: 'Layers', quality: 'Non-destructive' },
    { feature: 'Overlays', quality: 'Light leaks, borders' }
  ];

  const films = [
    { film: 'Kodak Portra', series: '160, 400, 800' },
    { film: 'Fuji', series: 'Pro 400H, Velvia' },
    { film: 'Ilford', series: 'HP5, Delta, Pan F' },
    { film: 'Polaroid', series: 'Various instant' }
  ];

  const tips = [
    'Film look specialist',
    'One-time purchase',
    'Great film emulation',
    'Organize your library',
    'Batch processing',
    'Custom presets',
    'Overlays add character',
    'Worth for film lovers'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎞️ Exposure X</h1>
        <p className="text-gray-400 mb-8">Film emulation specialist</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">⭐ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{f.feature}</span>
                <span className="text-gray-400">{f.quality}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">🎬 Film Stocks</h2>
            {films.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{f.film}</span>
                <span className="text-gray-400">{f.series}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Exposure Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}