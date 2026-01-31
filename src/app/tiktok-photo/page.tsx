'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TikTokPhotoPage() {
  const content = [
    { type: 'Behind the scenes', views: 'Very high', style: 'Raw, authentic' },
    { type: 'Before/after edits', views: 'High', style: 'Transformation' },
    { type: 'Quick tips', views: 'High', style: 'Educational' },
    { type: 'Gear reviews', views: 'Medium', style: 'Informative' },
    { type: 'Day in the life', views: 'High', style: 'Personal' },
    { type: 'Trending sounds', views: 'Variable', style: 'Timely' }
  ];

  const growth = [
    { tactic: 'Post 1-3x daily', impact: 'Consistency wins' },
    { tactic: 'Use trending sounds', impact: 'Algorithm boost' },
    { tactic: 'Hook in first 2 sec', impact: 'Stop the scroll' },
    { tactic: 'Engage with comments', impact: 'Build community' },
    { tactic: 'Duet/stitch', impact: 'Reach new audiences' }
  ];

  const tips = [
    'Authenticity > perfection',
    'Vertical video only',
    'Hook viewers instantly',
    'Use trending audio',
    'Post consistently',
    'Engage with comments',
    'Cross-post to Reels',
    'Show personality'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎵 TikTok for Photographers</h1>
        <p className="text-gray-400 mb-8">Reach younger audiences</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📹 Content Ideas</h2>
            {content.map((c, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-cyan-400">{c.type}</div>
                <div className="text-gray-500">Views: {c.views} • {c.style}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">📈 Growth Tactics</h2>
            {growth.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{g.tactic}</span>
                <span className="text-gray-500">{g.impact}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 TikTok Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}