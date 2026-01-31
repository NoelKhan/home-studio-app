'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CulturalSensitivityPage() {
  const considerations = [
    { area: 'Religious sites', respect: 'Dress, behavior codes' },
    { area: 'Photography of people', respect: 'Ask permission first' },
    { area: 'Sacred objects', respect: 'May be forbidden' },
    { area: 'Private ceremonies', respect: 'Observe, don\'t intrude' },
    { area: 'Local customs', respect: 'Research beforehand' }
  ];

  const donts = [
    { avoid: 'Flash in sacred spaces', why: 'Disrespectful, disruptive' },
    { avoid: 'Photographing without consent', why: 'Privacy, beliefs' },
    { avoid: 'Blocking pathways', why: 'Pilgrims, worshippers' },
    { avoid: 'Touching artifacts', why: 'Preservation, respect' },
    { avoid: 'Disrespecting dress codes', why: 'Cultural norms' }
  ];

  const tips = [
    'Learn local customs',
    'Always ask permission',
    'Dress appropriately',
    'Observe before shooting',
    'Respect "no photo" signs',
    'Be patient and humble',
    'Give back when possible',
    'Learn basic local phrases'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🙏 Cultural Sensitivity</h1>
        <p className="text-gray-400 mb-8">Respectful photography</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🌍 Considerations</h2>
            {considerations.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{c.area}</span>
                <span className="text-gray-500">{c.respect}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">❌ Avoid</h2>
            {donts.map((d, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{d.avoid}</span>
                <span className="text-gray-500">{d.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Cultural Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}