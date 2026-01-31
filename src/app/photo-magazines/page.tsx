'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoMagazinesPage() {
  const print = [
    { magazine: 'British Journal of Photography', focus: 'Industry, fine art' },
    { magazine: 'Aperture', focus: 'Fine art quarterly' },
    { magazine: 'Foam Magazine', focus: 'Contemporary' },
    { magazine: 'LensCulture', focus: 'Discovery' },
    { magazine: 'Photography Week', focus: 'How-to, gear' }
  ];

  const online = [
    { site: 'PetaPixel', focus: 'News, gear' },
    { site: 'Fstoppers', focus: 'Tutorial, community' },
    { site: 'DPReview', focus: 'Camera reviews' },
    { site: 'Feature Shoot', focus: 'Project features' },
    { site: 'Magnum Photos', focus: 'Documentary' }
  ];

  const tips = [
    'Stay current with field',
    'Discover new work',
    'Learn techniques',
    'Follow industry news',
    'Submit your work',
    'Read interviews',
    'Study what gets published',
    'Support photo journalism'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📰 Photo Magazines</h1>
        <p className="text-gray-400 mb-8">Photography publications</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">📖 Print Magazines</h2>
            {print.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{p.magazine}</span>
                <span className="text-gray-500">{p.focus}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🌐 Online Resources</h2>
            {online.map((o, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{o.site}</span>
                <span className="text-gray-500">{o.focus}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Stay Informed</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-indigo-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}