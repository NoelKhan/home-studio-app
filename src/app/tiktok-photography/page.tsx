'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TiktokPhotographyPage() {
  const content = [
    { type: 'Behind the scenes', appeal: 'Raw, authentic' },
    { type: 'Before/after edits', appeal: 'Transformation' },
    { type: 'Quick tips', appeal: 'Value-packed' },
    { type: 'Gear reviews', appeal: 'Education' },
    { type: 'Trends + audio', appeal: 'Algorithm boost' }
  ];

  const tactics = [
    { tactic: 'Hook in 3 secs', why: 'Retention matters' },
    { tactic: 'Text overlays', why: 'Watched on mute' },
    { tactic: 'Trending sounds', why: 'Discovery boost' },
    { tactic: 'Post 1-3/day', why: 'Algorithm rewards' },
    { tactic: 'Engage fast', why: 'First hour crucial' }
  ];

  const tips = [
    'Vertical video only',
    'Fast-paced edits',
    'Hook immediately',
    'Show personality',
    'Jump on trends',
    'Use trending audio',
    'Post consistently',
    'Cross-post to Reels'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎵 TikTok for Photography</h1>
        <p className="text-gray-400 mb-8">Short-form video growth</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📋 Content Ideas</h2>
            {content.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{c.type}</span>
                <span className="text-gray-500">{c.appeal}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">🚀 Tactics</h2>
            {tactics.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{t.tactic}</span>
                <span className="text-gray-500">{t.why}</span>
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