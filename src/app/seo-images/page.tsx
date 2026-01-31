'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SEOImagesPage() {
  const factors = [
    { factor: 'File Name', example: 'wedding-photographer-seattle.jpg' },
    { factor: 'Alt Text', example: 'Describe image content' },
    { factor: 'Title Tag', example: 'Image title attribute' },
    { factor: 'File Size', example: 'Optimized for speed' },
    { factor: 'Dimensions', example: 'Appropriate for display' }
  ];

  const bestPractices = [
    { practice: 'Descriptive names', why: 'Search engines read them' },
    { practice: 'Alt text always', why: 'Accessibility + SEO' },
    { practice: 'Compress images', why: 'Page speed matters' },
    { practice: 'Use relevant keywords', why: 'Improves rankings' },
    { practice: 'Unique images', why: 'Original content preferred' }
  ];

  const tips = [
    'Use keywords in file names',
    'Write unique alt text for each',
    'Keep file sizes under 200KB',
    'Use WebP format when possible',
    'Include location keywords',
    'Don\'t keyword stuff',
    'Use captions strategically',
    'Submit image sitemap'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔍 SEO Images</h1>
        <p className="text-gray-400 mb-8">Optimize images for search engines</p>

        <h2 className="text-2xl font-bold mb-4">📊 SEO Factors</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {factors.map((f, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-green-400">{f.factor}</h3>
              <p className="text-sm text-gray-400">{f.example}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">✅ Best Practices</h2>
            {bestPractices.map((b, i) => (
              <div key={i} className="mb-2">
                <span className="text-green-400 font-semibold">{b.practice}</span>
                <p className="text-xs text-gray-400">{b.why}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 SEO Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}