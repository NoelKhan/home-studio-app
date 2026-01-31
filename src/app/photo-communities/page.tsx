'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoCommunitiesPage() {
  const online = [
    { community: 'Reddit r/photography', size: '5M+ members' },
    { community: 'DPReview Forums', size: 'Gear focused' },
    { community: 'Photo.net', size: 'Classic forum' },
    { community: 'Discord servers', size: 'Real-time chat' }
  ];

  const local = [
    { community: 'Camera clubs', meeting: 'Weekly/monthly' },
    { community: 'Meetup groups', meeting: 'Photo walks' },
    { community: 'Facebook groups', meeting: 'Local area' },
    { community: 'Workshop alumni', meeting: 'Stay connected' }
  ];

  const tips = [
    'Participate actively',
    'Give constructive feedback',
    'Share your work',
    'Ask questions',
    'Help beginners',
    'Avoid toxic debates',
    'Local events valuable',
    'Build relationships'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👥 Photo Communities</h1>
        <p className="text-gray-400 mb-8">Connect with other photographers</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🌐 Online</h2>
            {online.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{c.community}</span>
                <span className="text-gray-400">{c.size}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">📍 Local</h2>
            {local.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{l.community}</span>
                <span className="text-gray-400">{l.meeting}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Community Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}