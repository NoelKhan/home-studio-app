'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function YouTubePhotoPage() {
  const content = [
    { type: 'Tutorials', length: '10-20 min', value: 'Evergreen, searchable' },
    { type: 'Gear reviews', length: '8-15 min', value: 'High demand' },
    { type: 'BTS/vlogs', length: '15-30 min', value: 'Personal connection' },
    { type: 'Editing walkthroughs', length: '10-20 min', value: 'Educational' },
    { type: 'Shorts', length: '< 60 sec', value: 'Discovery, reach' }
  ];

  const growth = [
    { tactic: 'SEO titles/tags', why: 'Searchability' },
    { tactic: 'Consistent schedule', why: 'Algorithm + audience' },
    { tactic: 'Thumbnails matter', why: 'Click-through rate' },
    { tactic: 'Playlists', why: 'Watch time boost' },
    { tactic: 'Community posts', why: 'Engagement' }
  ];

  const tips = [
    'Thumbnails = 50% of success',
    'First 30 sec critical',
    'Ask for subs',
    'Consistent upload schedule',
    'SEO in titles/descriptions',
    'Create playlists',
    'Engage in comments',
    'Long-form + Shorts combo'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">▶️ YouTube for Photographers</h1>
        <p className="text-gray-400 mb-8">Build authority with video</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📹 Content Types</h2>
            {content.map((c, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-red-400">{c.type}: {c.length}</div>
                <div className="text-gray-500">{c.value}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">📈 Growth Strategy</h2>
            {growth.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{g.tactic}</span>
                <span className="text-gray-500">{g.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-rose-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 YouTube Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}