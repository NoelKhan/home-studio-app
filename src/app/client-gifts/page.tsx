'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ClientGiftsPage() {
  const occasions = [
    { occasion: 'Session', gift: 'Small thank you' },
    { occasion: 'Delivery', gift: 'With gallery/prints' },
    { occasion: 'Holiday', gift: 'Seasonal touch' },
    { occasion: 'Birthday', gift: 'Personal connection' },
    { occasion: 'Referral', gift: 'Thank you reward' }
  ];

  const ideas = [
    { gift: 'Print Credit', cost: '$$', impact: 'High' },
    { gift: 'Candle', cost: '$', impact: 'Medium' },
    { gift: 'Chocolates', cost: '$', impact: 'Medium' },
    { gift: 'Photo Album', cost: '$$$', impact: 'High' },
    { gift: 'Custom Item', cost: '$$', impact: 'High' }
  ];

  const tips = [
    'Match gift to client value',
    'Personalize when possible',
    'Presentation matters',
    'Budget for gifts in pricing',
    'Local/handmade is thoughtful',
    'Avoid allergies (food gifts)',
    'Include handwritten note',
    'Brand subtly if at all'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎁 Client Gifts</h1>
        <p className="text-gray-400 mb-8">Thoughtful client appreciation</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📅 Occasions</h2>
            {occasions.map((o, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{o.occasion}</span>
                <span className="text-gray-400">{o.gift}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">💡 Gift Ideas</h2>
            {ideas.map((i, idx) => (
              <div key={idx} className="mb-2">
                <span className="text-amber-400">{i.gift}</span>
                <span className="text-gray-400 text-sm ml-2">{i.cost} | Impact: {i.impact}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Gift Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}