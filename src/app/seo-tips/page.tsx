'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SEOTipsPage() {
  const onPage = [
    { element: 'Title Tag', where: 'Page title' },
    { element: 'Meta Description', where: 'Search snippet' },
    { element: 'Headers', where: 'H1, H2, H3' },
    { element: 'Image Alt Text', where: 'All images' },
    { element: 'URL Structure', where: 'Clean URLs' }
  ];

  const keywords = [
    { type: 'Local', example: '[City] photographer' },
    { type: 'Service', example: 'Family photography' },
    { type: 'Long-tail', example: 'Outdoor family photos [city]' },
    { type: 'Intent', example: 'Best wedding photographer near me' }
  ];

  const tips = [
    'Research keywords first',
    'Optimize for local search',
    'Google Business Profile essential',
    'Get quality backlinks',
    'Fast site speed matters',
    'Mobile-friendly required',
    'Regular fresh content',
    'Track rankings monthly'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔍 SEO Tips</h1>
        <p className="text-gray-400 mb-8">Search engine optimization</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📄 On-Page SEO</h2>
            {onPage.map((o, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{o.element}</span>
                <span className="text-gray-400">{o.where}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🔑 Keywords</h2>
            {keywords.map((k, i) => (
              <div key={i} className="mb-2">
                <span className="text-blue-400">{k.type}</span>
                <p className="text-xs text-gray-400">{k.example}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 SEO Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}