'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ThankYouCardsPage() {
  const occasions = [
    { occasion: 'Post-Session', timing: 'Within 1 week' },
    { occasion: 'Gallery Delivery', timing: 'With delivery' },
    { occasion: 'Print Order', timing: 'With package' },
    { occasion: 'Referral', timing: 'After booking' },
    { occasion: 'Holiday', timing: 'Seasonal' }
  ];

  const elements = [
    { element: 'Quality Card Stock', why: 'Professional feel' },
    { element: 'Personal Message', why: 'Genuine connection' },
    { element: 'Brand Design', why: 'Recognition' },
    { element: 'Handwritten', why: 'Personal touch' },
    { element: 'Small Gift', why: 'Memorable' }
  ];

  const tips = [
    'Handwrite when possible',
    'Be specific in thanks',
    'Match brand aesthetic',
    'Order in bulk to save',
    'Keep cards on hand',
    'Add small gift item',
    'Include business card',
    'Mail in nice envelope'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💌 Thank You Cards</h1>
        <p className="text-gray-400 mb-8">Client appreciation touches</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📅 When to Send</h2>
            {occasions.map((o, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{o.occasion}</span>
                <span className="text-gray-400">{o.timing}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">✨ Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{e.element}</span>
                <span className="text-gray-400">{e.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Card Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}