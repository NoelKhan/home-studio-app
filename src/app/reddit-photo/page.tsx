'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function RedditPhotoPage() {
  const subreddits = [
    { sub: 'r/photography', focus: 'General discussion' },
    { sub: 'r/photocritique', focus: 'Feedback on work' },
    { sub: 'r/AskPhotography', focus: 'Q&A format' },
    { sub: 'r/EditMyRaw', focus: 'Edit practice' }
  ];

  const niche = [
    { sub: 'r/portraits', focus: 'Portrait work' },
    { sub: 'r/streetphotography', focus: 'Street shots' },
    { sub: 'r/LandscapePhotography', focus: 'Nature scenes' },
    { sub: 'r/WeddingPhotography', focus: 'Wedding pros' }
  ];

  const tips = [
    'Read rules before posting',
    'Search before asking',
    'Be specific in questions',
    'Share and comment',
    'Take criticism well',
    'Helpful community overall',
    'Weekly threads useful',
    'Gear threads exist'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔴 Reddit Photo</h1>
        <p className="text-gray-400 mb-8">Photography on Reddit</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📌 Main Subreddits</h2>
            {subreddits.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{s.sub}</span>
                <span className="text-gray-400">{s.focus}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">🎯 Niche Subs</h2>
            {niche.map((n, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{n.sub}</span>
                <span className="text-gray-400">{n.focus}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Reddit Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}