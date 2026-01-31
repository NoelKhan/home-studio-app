'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BloggingPhotoPage() {
  const topics = [
    { topic: 'Client features', seo: 'Location + service keywords' },
    { topic: 'How-to guides', seo: 'Educational, shareable' },
    { topic: 'What to wear', seo: 'Client prep, helpful' },
    { topic: 'Location guides', seo: 'Local SEO boost' },
    { topic: 'FAQs', seo: 'Answer common questions' },
    { topic: 'Behind the scenes', seo: 'Personal connection' }
  ];

  const structure = [
    { element: 'SEO title', format: '50-60 characters' },
    { element: 'Meta description', format: '150-160 characters' },
    { element: 'Header image', format: 'Optimized, relevant' },
    { element: 'Subheadings', format: 'H2, H3 with keywords' },
    { element: 'Internal links', format: 'Related posts, services' },
    { element: 'Call to action', format: 'Contact, book session' }
  ];

  const tips = [
    'Consistency over volume',
    'Quality images essential',
    'Keywords naturally',
    'Long-form performs better',
    'Share on social',
    'Update old posts',
    'Guest post for backlinks',
    'Email new posts to list'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">✍️ Blogging for Photographers</h1>
        <p className="text-gray-400 mb-8">Content that drives traffic</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📝 Blog Topics</h2>
            {topics.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{t.topic}</span>
                <span className="text-gray-500">{t.seo}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📋 Post Structure</h2>
            {structure.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{s.element}</span>
                <span className="text-gray-500">{s.format}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Blogging Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}