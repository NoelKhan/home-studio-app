'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SocialMediaPhotoPage() {
  const platforms = [
    { platform: 'Instagram', focus: 'Visual portfolio', audience: 'General, young' },
    { platform: 'Pinterest', focus: 'Inspiration, discovery', audience: 'Wedding, lifestyle' },
    { platform: 'TikTok', focus: 'BTS, tutorials', audience: 'Young, viral' },
    { platform: 'Facebook', focus: 'Community, events', audience: 'Older, local' },
    { platform: 'YouTube', focus: 'Long-form tutorials', audience: 'Learning-focused' },
    { platform: 'LinkedIn', focus: 'Professional', audience: 'Corporate clients' }
  ];

  const content = [
    { type: 'Portfolio posts', frequency: '3-5x/week' },
    { type: 'Behind the scenes', frequency: '2-3x/week' },
    { type: 'Tips & tutorials', frequency: '1-2x/week' },
    { type: 'Stories/reels', frequency: 'Daily' },
    { type: 'Client features', frequency: '1x/week' }
  ];

  const tips = [
    'Pick 2-3 platforms max',
    'Consistent posting schedule',
    'Engage with followers',
    'Use relevant hashtags',
    'Show your personality',
    'Mix content types',
    'Cross-promote content',
    'Track analytics'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📱 Social Media for Photographers</h1>
        <p className="text-gray-400 mb-8">Build your online presence</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📊 Platform Guide</h2>
            {platforms.map((p, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-blue-400">{p.platform}</div>
                <div className="text-gray-500">{p.focus} • {p.audience}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">📅 Content Calendar</h2>
            {content.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{c.type}</span>
                <span className="text-gray-500">{c.frequency}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Social Media Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}