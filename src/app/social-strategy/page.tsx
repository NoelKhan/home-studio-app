'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SocialStrategyPage() {
  const platforms = [
    { platform: 'Instagram', best: 'Portfolio, behind scenes', format: 'Square, Reels, Stories' },
    { platform: 'TikTok', best: 'Process videos, tips', format: 'Vertical video' },
    { platform: 'Pinterest', best: 'Portfolio discovery', format: 'Vertical pins' },
    { platform: 'LinkedIn', best: 'B2B, corporate work', format: 'Professional posts' }
  ];

  const contentTypes = [
    { type: 'Portfolio Posts', frequency: '2-3x/week' },
    { type: 'Behind the Scenes', frequency: '1-2x/week' },
    { type: 'Tips & Tutorials', frequency: '1x/week' },
    { type: 'Client Features', frequency: 'After delivery' },
    { type: 'Personal/Story', frequency: '1x/week' }
  ];

  const tips = [
    'Post consistently, not constantly',
    'Engage with your community',
    'Use relevant hashtags strategically',
    'Show your personality',
    'Share the process, not just results',
    'Cross-promote across platforms'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📱 Social Media Strategy</h1>
        <p className="text-gray-400 mb-8">Build your photography brand online</p>

        <h2 className="text-2xl font-bold mb-4">🌐 Platform Guide</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {platforms.map((p, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{p.platform}</h3>
              <p className="text-sm text-cyan-400">Best for: {p.best}</p>
              <p className="text-xs text-gray-400">Format: {p.format}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📅 Content Mix</h2>
            {contentTypes.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{c.type}</span>
                <span className="text-green-400">{c.frequency}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Strategy Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}