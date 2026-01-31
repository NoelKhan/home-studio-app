'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PodcastListPage() {
  const podcasts = [
    { name: 'The Portrait System', focus: 'Portrait business' },
    { name: 'Six Figure Photography', focus: 'Business growth' },
    { name: 'The Sprocket Podcast', focus: 'Film photography' },
    { name: 'Photo Biz Exposed', focus: 'Business tips' },
    { name: 'The Wedding Photo Hangover', focus: 'Wedding photo' },
    { name: 'Master Photography', focus: 'All topics' }
  ];

  const benefits = [
    { benefit: 'Learn while driving', when: 'Commute' },
    { benefit: 'Industry insights', when: 'Interviews' },
    { benefit: 'Business advice', when: 'Episodes' },
    { benefit: 'Inspiration', when: 'Stories' }
  ];

  const tips = [
    'Subscribe to favorites',
    'Download for offline',
    'Listen at 1.5x',
    'Take notes on ideas',
    'Share good episodes',
    'Try recommended tips',
    'Mix topics',
    'Review older episodes'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎙️ Podcast List</h1>
        <p className="text-gray-400 mb-8">Audio learning resources</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🎧 Top Podcasts</h2>
            {podcasts.map((p, i) => (
              <div key={i} className="mb-2">
                <span className="text-purple-400">{p.name}</span>
                <p className="text-xs text-gray-400">{p.focus}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">✅ Benefits</h2>
            {benefits.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{b.benefit}</span>
                <span className="text-gray-400">{b.when}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Podcast Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}