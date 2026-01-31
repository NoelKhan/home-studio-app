'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PortfolioWebsitePage() {
  const platforms = [
    { platform: 'Squarespace', best: 'Design flexibility', price: '$16-27/mo' },
    { platform: 'Showit', best: 'Total customization', price: '$19-34/mo' },
    { platform: 'WordPress', best: 'Full control', price: 'Varies' },
    { platform: 'Format', best: 'Photographers', price: '$6-25/mo' },
    { platform: 'Pixieset', best: 'All-in-one', price: '$8-25/mo' }
  ];

  const sections = [
    { section: 'Homepage', content: 'Best work + CTA' },
    { section: 'Portfolio', content: 'Categorized galleries' },
    { section: 'About', content: 'Your story' },
    { section: 'Services', content: 'What you offer' },
    { section: 'Contact', content: 'Easy reach out' },
    { section: 'Blog', content: 'SEO + value' }
  ];

  const tips = [
    'Quality over quantity',
    'Cohesive style',
    'Clear categories',
    'Fast loading',
    'Mobile responsive',
    'Easy navigation',
    'Strong branding',
    'Regular updates'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💼 Portfolio Website</h1>
        <p className="text-gray-400 mb-8">Build your online presence</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🖥️ Platforms</h2>
            {platforms.map((p, i) => (
              <div key={i} className="mb-2">
                <span className="text-purple-400">{p.platform}</span>
                <p className="text-xs text-gray-400">{p.best} | {p.price}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📄 Essential Sections</h2>
            {sections.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{s.section}</span>
                <span className="text-gray-400">{s.content}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Portfolio Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}