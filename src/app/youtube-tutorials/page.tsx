'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function YouTubeTutorialsPage() {
  const channels = [
    { channel: 'Peter McKinnon', focus: 'Cinematic, tutorials' },
    { channel: 'Mango Street', focus: 'Portraits, presets' },
    { channel: 'Jessica Kobeissi', focus: 'Portraits, challenges' },
    { channel: 'Phlearn', focus: 'Photoshop, retouching' },
    { channel: 'Tony & Chelsea', focus: 'Reviews, tutorials' },
    { channel: 'Mark Wallace', focus: 'Lighting, studio' }
  ];

  const topics = [
    { topic: 'Camera settings', videos: 'Many' },
    { topic: 'Lighting setups', videos: 'Many' },
    { topic: 'Editing tutorials', videos: 'Extensive' },
    { topic: 'Gear reviews', videos: 'Extensive' },
    { topic: 'Business tips', videos: 'Growing' }
  ];

  const tips = [
    'Subscribe to favorites',
    'Create playlists',
    'Watch at 1.5x speed',
    'Take notes',
    'Try immediately',
    'Comment questions',
    'Check timestamps',
    'Mix creators'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📺 YouTube Tutorials</h1>
        <p className="text-gray-400 mb-8">Free video learning</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📹 Top Channels</h2>
            {channels.map((c, i) => (
              <div key={i} className="mb-2">
                <span className="text-red-400">{c.channel}</span>
                <p className="text-xs text-gray-400">{c.focus}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🔍 Topics</h2>
            {topics.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.topic}</span>
                <span className="text-gray-400">{t.videos}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 YouTube Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}