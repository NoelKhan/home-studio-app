'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FineArtPrintsPage() {
  const papers = [
    { paper: 'Hahnemühle Photo Rag', type: 'Matte cotton' },
    { paper: 'Canson Platine', type: 'Fiber base' },
    { paper: 'Epson Legacy', type: 'Cotton rag' },
    { paper: 'Ilford Gold Fibre', type: 'Baryta' }
  ];

  const sizes = [
    { size: '11x14"', use: 'Entry point' },
    { size: '16x20"', use: 'Popular choice' },
    { size: '24x30"', use: 'Statement piece' },
    { size: '40x60"', use: 'Collector size' }
  ];

  const tips = [
    'Museum-quality papers only',
    'Archival inks essential',
    'Signed and numbered',
    'Certificate of authenticity',
    'Limited editions',
    'Consistent editions sizes',
    'Proper storage',
    'Insurance for valuable work'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎨 Fine Art Prints</h1>
        <p className="text-gray-400 mb-8">Museum quality output</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📄 Fine Art Papers</h2>
            {papers.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{p.paper}</span>
                <span className="text-gray-400">{p.type}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">📐 Print Sizes</h2>
            {sizes.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{s.size}</span>
                <span className="text-gray-400">{s.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Fine Art Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}