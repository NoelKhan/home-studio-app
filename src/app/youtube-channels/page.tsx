'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function YouTubeChannelsPage() {
  const technical = [
    { channel: 'Tony & Chelsea Northrup', focus: 'Gear, tutorials' },
    { channel: 'Peter McKinnon', focus: 'Creative, vlogs' },
    { channel: 'Gerald Undone', focus: 'Deep gear reviews' },
    { channel: 'Mark Wallace', focus: 'Studio lighting' }
  ];

  const creative = [
    { channel: 'Sean Tucker', focus: 'Philosophy, meaning' },
    { channel: 'Thomas Heaton', focus: 'Landscape' },
    { channel: 'Jamie Windsor', focus: 'Art, critique' },
    { channel: 'Mango Street', focus: 'Portrait, style' }
  ];

  const tips = [
    'Subscribe selectively',
    'Watch at 1.5x speed',
    'Take notes on techniques',
    'Try tutorials immediately',
    'Avoid gear rabbit hole',
    'Balance entertainment/learning',
    'Patreon for deep dives',
    'Comment, engage'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">▶️ YouTube Channels</h1>
        <p className="text-gray-400 mb-8">Learn from the best</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">🔧 Technical</h2>
            {technical.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{c.channel}</span>
                <span className="text-gray-400">{c.focus}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">🎨 Creative</h2>
            {creative.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{c.channel}</span>
                <span className="text-gray-400">{c.focus}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 YouTube Learning Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}