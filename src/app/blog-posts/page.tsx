'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BlogPostsPage() {
  const topics = [
    { topic: 'What to Wear', audience: 'Clients' },
    { topic: 'Location Guides', audience: 'SEO + Clients' },
    { topic: 'Session Spotlights', audience: 'Portfolio' },
    { topic: 'Photography Tips', audience: 'SEO' },
    { topic: 'Wedding Planning', audience: 'Engaged couples' }
  ];

  const structure = [
    { element: 'Headline', purpose: 'SEO + Click' },
    { element: 'Intro', purpose: 'Hook reader' },
    { element: 'Main Content', purpose: 'Value' },
    { element: 'Images', purpose: 'Visual interest' },
    { element: 'CTA', purpose: 'Next step' }
  ];

  const tips = [
    'Keyword research first',
    'Long-form ranks better',
    'Include many images',
    'Internal linking',
    'Regular publishing',
    'Share on social',
    'Email to subscribers',
    'Update old posts'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📝 Blog Posts</h1>
        <p className="text-gray-400 mb-8">Content marketing strategy</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">💡 Topic Ideas</h2>
            {topics.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{t.topic}</span>
                <span className="text-gray-400">{t.audience}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📋 Structure</h2>
            {structure.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{s.element}</span>
                <span className="text-gray-400">{s.purpose}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Blogging Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}