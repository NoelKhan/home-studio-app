'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function EngagementPhotoPage() {
  const purposes = [
    { purpose: 'Save the dates', use: 'Announcements' },
    { purpose: 'Wedding website', use: 'Personal touch' },
    { purpose: 'Guest book', use: 'Sign-in display' },
    { purpose: 'Practice session', use: 'Get comfortable with photographer' },
    { purpose: 'Wall art', use: 'Home decor' }
  ];

  const locations = [
    { type: 'Where you met', meaning: 'Sentimental' },
    { type: 'Wedding venue', meaning: 'Preview' },
    { type: 'Urban city', meaning: 'Modern, editorial' },
    { type: 'Nature/parks', meaning: 'Romantic, timeless' },
    { type: 'Home', meaning: 'Intimate, personal' }
  ];

  const tips = [
    'Include the ring',
    'Coordinate outfits',
    'Multiple locations',
    'Golden hour magic',
    'Practice for wedding day',
    'Show personality',
    'Include pets if wanted',
    'Wardrobe changes'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💍 Engagement Photography</h1>
        <p className="text-gray-400 mb-8">Celebrate your commitment</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">✨ Photo Purposes</h2>
            {purposes.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{p.purpose}</span>
                <span className="text-gray-500">{p.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📍 Location Ideas</h2>
            {locations.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{l.type}</span>
                <span className="text-gray-500">{l.meaning}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Engagement Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}