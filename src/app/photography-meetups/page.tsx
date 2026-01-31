'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotographyMeetupsPage() {
  const types = [
    { type: 'Photo walks', activity: 'Shoot together' },
    { type: 'Studio sessions', activity: 'Shared lighting' },
    { type: 'Model shoots', activity: 'Group portraits' },
    { type: 'Edit nights', activity: 'Learn processing' }
  ];

  const find = [
    { platform: 'Meetup.com', coverage: 'Global' },
    { platform: 'Facebook Events', coverage: 'Local' },
    { platform: 'Instagram', coverage: 'Community posts' },
    { platform: 'Camera stores', coverage: 'Local events' }
  ];

  const tips = [
    'RSVP early',
    'Bring charged batteries',
    'Dress appropriately',
    'Network actively',
    'Exchange contacts',
    'Share your photos after',
    'Be respectful',
    'Start your own meetup'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🤝 Photography Meetups</h1>
        <p className="text-gray-400 mb-8">Connect in person</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">📅 Meetup Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{t.type}</span>
                <span className="text-gray-400">{t.activity}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🔍 Where to Find</h2>
            {find.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{f.platform}</span>
                <span className="text-gray-400">{f.coverage}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Meetup Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}