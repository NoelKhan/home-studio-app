'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FilmCamerasPage() {
  const slrs = [
    { camera: 'Canon AE-1', mount: 'FD', era: '1976', notes: 'Most popular starter' },
    { camera: 'Nikon FM2', mount: 'F', era: '1982', notes: 'All mechanical, pro' },
    { camera: 'Pentax K1000', mount: 'K', era: '1976', notes: 'Simple, student fav' },
    { camera: 'Olympus OM-1', mount: 'OM', era: '1972', notes: 'Compact, quiet' },
    { camera: 'Minolta X-700', mount: 'MD', era: '1981', notes: 'Program mode pioneer' }
  ];

  const rangefinders = [
    { camera: 'Leica M6', mount: 'M', era: '1984', notes: 'Gold standard' },
    { camera: 'Voigtlander Bessa', mount: 'M', era: '2000s', notes: 'Budget M mount' },
    { camera: 'Canon P', mount: 'LTM', era: '1959', notes: 'Affordable classic' },
    { camera: 'Contax G2', mount: 'G', era: '1996', notes: 'AF rangefinder' }
  ];

  const tips = [
    'Test before buying',
    'Check light seals',
    'Inspect shutter',
    'Verify meter accuracy',
    'Look for fungus',
    'Buy from reputable sellers',
    'CLA = Clean, Lube, Adjust',
    'Budget for repairs'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Film Cameras</h1>
        <p className="text-gray-400 mb-8">Classic camera guide</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">🔍 SLR Cameras</h2>
            {slrs.map((c, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-emerald-400">{c.camera}</div>
                <div className="text-gray-500">{c.mount} • {c.era} • {c.notes}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">📐 Rangefinders</h2>
            {rangefinders.map((c, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-teal-400">{c.camera}</div>
                <div className="text-gray-500">{c.mount} • {c.era} • {c.notes}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Buying Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-emerald-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}