'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TwitterStrategyPage() {
  const content = [
    { type: 'Photo threads', engagement: 'Storytelling' },
    { type: 'Tips/tutorials', engagement: 'Value content' },
    { type: 'Behind scenes', engagement: 'Authenticity' },
    { type: 'Industry news', engagement: 'Thought leadership' },
    { type: 'Engagement tweets', engagement: 'Community' }
  ];

  const tactics = [
    { tactic: 'Tweet threads', benefit: 'Deeper content' },
    { tactic: 'Quote tweets', benefit: 'Add perspective' },
    { tactic: 'Twitter Spaces', benefit: 'Live audio' },
    { tactic: 'Photo replies', benefit: 'Visual engagement' },
    { tactic: 'Polls', benefit: 'Interactive content' }
  ];

  const tips = [
    'Tweet multiple times daily',
    'Engage in conversations',
    'Use 1-2 hashtags',
    'Join photo communities',
    'Share quick tips',
    'Thread longer content',
    'Reply to bigger accounts',
    'Build genuine connections'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🐦 Twitter Strategy</h1>
        <p className="text-gray-400 mb-8">Real-time engagement platform</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-sky-400">📋 Content Types</h2>
            {content.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-sky-400">{c.type}</span>
                <span className="text-gray-500">{c.engagement}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🚀 Tactics</h2>
            {tactics.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{t.tactic}</span>
                <span className="text-gray-500">{t.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-sky-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Twitter Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-sky-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}