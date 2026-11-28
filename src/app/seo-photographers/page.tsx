'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SEOPhotographersPage() {
  const basics = [
    { element: 'Keyword research', action: 'Find what clients search' },
    { element: 'On-page SEO', action: 'Titles, meta, headings' },
    { element: 'Image optimization', action: 'Alt text, file names' },
    { element: 'Local SEO', action: 'Google Business Profile' },
    { element: 'Content', action: 'Blog, portfolio pages' },
    { element: 'Backlinks', action: 'Directory listings, features' }
  ];

  const keywords = [
    { type: 'Service + Location', example: 'wedding photographer NYC' },
    { type: 'Niche specific', example: 'newborn photography near me' },
    { type: 'Problem-solving', example: 'best family photographer' },
    { type: 'Long-tail', example: 'outdoor maternity photos Brooklyn' }
  ];

  const tips = [
    'Location in page titles',
    'Alt text on all images',
    'Fast loading site',
    'Mobile-friendly essential',
    'Blog regularly',
    'Get Google reviews',
    'List in directories',
    'Schema markup for business'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔍 SEO for Photographers</h1>
        <p className="text-gray-400 mb-8">Get found on Google</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📋 SEO Basics</h2>
            {basics.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{b.element}</span>
                <span className="text-gray-500">{b.action}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">🔑 Keyword Types</h2>
            {keywords.map((k, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-emerald-400">{k.type}</div>
                <div className="text-gray-500">&quot;{k.example}&quot;</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 SEO Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}