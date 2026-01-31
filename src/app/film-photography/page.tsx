'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FilmPhotographyPage() {
  const formats = [
    { format: '35mm', pros: 'Affordable, many cameras', cons: 'Smaller negatives' },
    { format: 'Medium format', pros: 'Large negatives, detail', cons: 'Expensive, slower' },
    { format: 'Large format', pros: 'Ultimate quality', cons: 'Complex, expensive' },
    { format: 'Instant', pros: 'Immediate prints', cons: 'Costly per shot' }
  ];

  const reasons = [
    { reason: 'Unique look', benefit: 'Organic grain, colors' },
    { reason: 'Slows you down', benefit: 'More intentional' },
    { reason: 'No chimping', benefit: 'Trust your skills' },
    { reason: 'Tangible results', benefit: 'Physical negatives' }
  ];

  const tips = [
    'Start with 35mm',
    'Learn to meter manually',
    'Keep notes on exposures',
    'Try various film stocks',
    'Learn home developing',
    'Store film in fridge',
    'Bracket important shots',
    'Join film communities'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎞️ Film Photography</h1>
        <p className="text-gray-400 mb-8">Analog photography guide</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📷 Film Formats</h2>
            {formats.map((f, i) => (
              <div key={i} className="mb-3 text-sm">
                <div className="text-amber-400 font-medium">{f.format}</div>
                <div className="text-gray-400">✓ {f.pros} | ✗ {f.cons}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">❤️ Why Film</h2>
            {reasons.map((r, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{r.reason}</span>
                <span className="text-gray-400">{r.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Film Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}