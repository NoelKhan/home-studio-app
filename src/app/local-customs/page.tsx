'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LocalCustomsPage() {
  const customs = [
    { region: 'Asia', notes: 'Remove shoes, modest dress' },
    { region: 'Middle East', notes: 'Gender norms, conservative' },
    { region: 'Europe', notes: 'Varies by country widely' },
    { region: 'South America', notes: 'Warm, personal space' },
    { region: 'Africa', notes: 'Tribal customs, respect elders' }
  ];

  const photoCustoms = [
    { custom: 'Portrait permission', norm: 'Always ask first' },
    { custom: 'Children', norm: 'Extra caution, parents' },
    { custom: 'Religious spaces', norm: 'Check rules' },
    { custom: 'Military/govt', norm: 'Usually forbidden' },
    { custom: 'Markets', norm: 'Ask vendors first' }
  ];

  const tips = [
    'Research before arrival',
    'Observe locals first',
    'When in doubt, ask',
    'Smile goes far',
    'Learn greetings',
    'Respect meal customs',
    'Note body language',
    'Be adaptable'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌍 Local Customs</h1>
        <p className="text-gray-400 mb-8">Cultural awareness</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🗺️ Regional Customs</h2>
            {customs.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{c.region}</span>
                <span className="text-gray-500">{c.notes}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">📷 Photo Customs</h2>
            {photoCustoms.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{p.custom}</span>
                <span className="text-gray-500">{p.norm}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Customs Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}