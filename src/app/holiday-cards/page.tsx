'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function HolidayCardsPage() {
  const styles = [
    { style: 'Classic portrait', occasion: 'Any holiday' },
    { style: 'Matching PJs', occasion: 'Christmas' },
    { style: 'Outdoor nature', occasion: 'Fall/Winter' },
    { style: 'Studio props', occasion: 'Themed' }
  ];

  const planning = [
    { when: 'Book session', timing: 'October' },
    { when: 'Shoot date', timing: 'Early November' },
    { when: 'Delivery', timing: 'Late November' },
    { when: 'Mail cards', timing: 'Early December' }
  ];

  const tips = [
    'Coordinate outfits',
    'Avoid logos/text',
    'Solid colors work best',
    'Plan for card crop',
    'Leave text space',
    'Vertical and horizontal',
    'Quick kid sessions',
    'Bring treats/bribes'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎄 Holiday Cards</h1>
        <p className="text-gray-400 mb-8">Seasonal photo sessions</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">🎨 Card Styles</h2>
            {styles.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{s.style}</span>
                <span className="text-gray-400">{s.occasion}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📅 Timeline</h2>
            {planning.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{p.when}</span>
                <span className="text-gray-400">{p.timing}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-green-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Holiday Card Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}