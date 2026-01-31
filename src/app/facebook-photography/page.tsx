'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FacebookPhotographyPage() {
  const content = [
    { type: 'Album posts', engagement: 'Showcase portfolios' },
    { type: 'Video content', engagement: 'Higher reach' },
    { type: 'Stories', engagement: 'Daily connection' },
    { type: 'Reels', engagement: 'New audience reach' },
    { type: 'Groups', engagement: 'Community building' }
  ];

  const features = [
    { feature: 'Facebook Groups', benefit: 'Niche communities' },
    { feature: 'Business Page', benefit: 'Professional presence' },
    { feature: 'Messenger', benefit: 'Client communication' },
    { feature: 'Events', benefit: 'Workshop promotion' },
    { feature: 'Ads Manager', benefit: 'Targeted advertising' }
  ];

  const tips = [
    'Video outperforms images',
    'Groups drive engagement',
    'Respond to messages fast',
    'Use Facebook Ads',
    'Cross-post from Instagram',
    'Build community',
    'Share client testimonials',
    'Older demographic here'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📘 Facebook for Photography</h1>
        <p className="text-gray-400 mb-8">Community building strategy</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📋 Content Types</h2>
            {content.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{c.type}</span>
                <span className="text-gray-500">{c.engagement}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">🛠️ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{f.feature}</span>
                <span className="text-gray-500">{f.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Facebook Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}