'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FilmStocksPage() {
  const color = [
    { stock: 'Kodak Portra 400', character: 'Skin tones, warm, versatile' },
    { stock: 'Kodak Portra 160', character: 'Fine grain, studio' },
    { stock: 'Kodak Portra 800', character: 'Low light, grainy' },
    { stock: 'Kodak Gold 200', character: 'Warm, affordable' },
    { stock: 'Kodak Ektar 100', character: 'Saturated, landscapes' },
    { stock: 'Fuji Pro 400H', character: 'Cool, discontinued' },
    { stock: 'Cinestill 800T', character: 'Tungsten, halation' },
    { stock: 'Cinestill 50D', character: 'Daylight, fine grain' }
  ];

  const bw = [
    { stock: 'Ilford HP5+', character: 'Versatile, pushable' },
    { stock: 'Ilford Delta 100', character: 'Fine grain, sharp' },
    { stock: 'Ilford Delta 3200', character: 'Low light, grainy' },
    { stock: 'Kodak Tri-X 400', character: 'Classic, contrasty' },
    { stock: 'Kodak T-Max 400', character: 'Modern, fine grain' },
    { stock: 'Fomapan 400', character: 'Budget, classic look' }
  ];

  const tips = [
    'Portra for portraits',
    'Ektar for landscapes',
    'HP5 for all-around B&W',
    'Tri-X for street',
    'Gold for budget color',
    'Cinestill for night',
    'Store in fridge',
    'Shoot before expiry'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎨 Film Stocks</h1>
        <p className="text-gray-400 mb-8">Choose your look</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">🌈 Color Films</h2>
            {color.map((f, i) => (
              <div key={i} className="mb-2 text-sm">
                <span className="text-orange-400">{f.stock}</span>
                <span className="text-gray-500"> • {f.character}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-gray-300">⬛ B&W Films</h2>
            {bw.map((f, i) => (
              <div key={i} className="mb-2 text-sm">
                <span className="text-gray-300">{f.stock}</span>
                <span className="text-gray-500"> • {f.character}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-gray-800 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Stock Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}