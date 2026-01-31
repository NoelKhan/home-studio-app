'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SocialContentPage() {
  const platforms = [
    { platform: 'Instagram', ratio: '1:1, 4:5, 9:16', style: 'Polished, aesthetic' },
    { platform: 'TikTok', ratio: '9:16', style: 'Raw, authentic' },
    { platform: 'Facebook', ratio: '1:1, 16:9', style: 'Varied, engaging' },
    { platform: 'Pinterest', ratio: '2:3', style: 'Inspiring, save-worthy' },
    { platform: 'LinkedIn', ratio: '1.91:1, 1:1', style: 'Professional' }
  ];

  const contentTypes = [
    { type: 'Product Hero', frequency: 'Regular' },
    { type: 'Lifestyle/In-Use', frequency: 'Frequent' },
    { type: 'Behind Scenes', frequency: 'Weekly' },
    { type: 'User Generated', frequency: 'Repost weekly' },
    { type: 'Educational', frequency: '2-3x weekly' }
  ];

  const tips = [
    'Shoot vertical for Stories/Reels',
    'Leave space for text overlays',
    'Batch content for efficiency',
    'Create templates for consistency',
    'Capture video alongside stills',
    'Plan grid aesthetic',
    'Use trending formats quickly',
    'Repurpose across platforms'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📱 Social Content</h1>
        <p className="text-gray-400 mb-8">Create platform-optimized content</p>

        <h2 className="text-2xl font-bold mb-4">📊 Platform Specs</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {platforms.map((p, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{p.platform}</h3>
              <p className="text-sm text-cyan-400">{p.ratio}</p>
              <p className="text-xs text-gray-400">{p.style}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📸 Content Types</h2>
            {contentTypes.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{c.type}</span>
                <span className="text-gray-400">{c.frequency}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Social Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}