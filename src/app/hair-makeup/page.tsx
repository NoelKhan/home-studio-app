'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function HairMakeupPage() {
  const makeup = [
    { tip: 'More is Less', reason: 'Camera requires more than everyday' },
    { tip: 'Matte Finish', reason: 'Reduces shine and hot spots' },
    { tip: 'Define Eyes', reason: 'They\'re the focus' },
    { tip: 'Lip Color', reason: 'Adds dimension' },
    { tip: 'Set with Powder', reason: 'Prevents shine during shoot' }
  ];

  const hair = [
    { style: 'Natural', best: 'Lifestyle, casual' },
    { style: 'Styled Up', best: 'Formal, elegant' },
    { style: 'Loose Waves', best: 'Romantic, soft' },
    { style: 'Sleek Straight', best: 'Modern, editorial' },
    { style: 'Textured', best: 'Edgy, fashion' }
  ];

  const tips = [
    'Recommend pro HMUA for events',
    'Allow time for hair/makeup',
    'Have touch-up kit on set',
    'Blotting papers for shine',
    'Hair spray for flyaways',
    'Coordinate with wardrobe',
    'Test looks before shoot day',
    'Consider multiple looks'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💄 Hair & Makeup</h1>
        <p className="text-gray-400 mb-8">Photo-ready styling tips</p>

        <h2 className="text-2xl font-bold mb-4">💋 Makeup for Photos</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {makeup.map((m, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-pink-400">{m.tip}</h3>
              <p className="text-sm text-gray-400">{m.reason}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-pink-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💇 Hair Styles</h2>
            {hair.map((h, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{h.style}</span>
                <span className="text-gray-400">{h.best}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 HMUA Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}