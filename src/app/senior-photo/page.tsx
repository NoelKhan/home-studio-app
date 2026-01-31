'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SeniorPhotoPage() {
  const elements = [
    { element: 'Multiple outfits', count: '3-5 looks' },
    { element: 'Locations', count: '2-3 spots' },
    { element: 'Props/interests', count: 'Sports, music, hobbies' },
    { element: 'Formal/casual mix', count: 'Variety' },
    { element: 'Group shots', count: 'Friends optional' }
  ];

  const trends = [
    { trend: 'Urban/industrial', look: 'Edgy, modern' },
    { trend: 'Golden hour fields', look: 'Dreamy, timeless' },
    { trend: 'Letter jackets', look: 'School pride' },
    { trend: 'Studio glamour', look: 'Magazine style' },
    { trend: 'Action shots', look: 'Sports, dance' }
  ];

  const tips = [
    'Book 3-6 months early',
    'Personalize the session',
    'Include interests',
    'Parent input welcome',
    'Fun > formal',
    'Build teen rapport',
    'Offer products/albums',
    'Referral program'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎒 Senior Portraits</h1>
        <p className="text-gray-400 mb-8">High school milestone photos</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📋 Session Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{e.element}</span>
                <span className="text-gray-500">{e.count}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🔥 Trends</h2>
            {trends.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{t.trend}</span>
                <span className="text-gray-500">{t.look}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Senior Photo Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}