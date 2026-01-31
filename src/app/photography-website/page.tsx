'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotographyWebsitePage() {
  const elements = [
    { element: 'Portfolio', purpose: 'Showcase work' },
    { element: 'About page', purpose: 'Build connection' },
    { element: 'Contact form', purpose: 'Lead capture' },
    { element: 'Pricing/packages', purpose: 'Set expectations' },
    { element: 'Blog', purpose: 'SEO, authority' }
  ];

  const platforms = [
    { platform: 'Squarespace', strength: 'Beautiful templates' },
    { platform: 'Showit', strength: 'Creative freedom' },
    { platform: 'WordPress', strength: 'Flexibility, plugins' },
    { platform: 'Pixieset', strength: 'Gallery focused' },
    { platform: 'Format', strength: 'Portfolio focused' }
  ];

  const tips = [
    'Fast loading essential',
    'Mobile responsive',
    'Clear navigation',
    'Strong portfolio curation',
    'Easy contact method',
    'Show your personality',
    'SEO optimization',
    'Regular updates'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌐 Photography Website</h1>
        <p className="text-gray-400 mb-8">Your online home</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📄 Key Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{e.element}</span>
                <span className="text-gray-500">{e.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">💻 Platforms</h2>
            {platforms.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{p.platform}</span>
                <span className="text-gray-500">{p.strength}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Website Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}