'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WebsiteTipsPage() {
  const elements = [
    { element: 'Clear Navigation', purpose: 'Easy browsing' },
    { element: 'Portfolio Gallery', purpose: 'Show work' },
    { element: 'About Page', purpose: 'Personal connection' },
    { element: 'Contact Form', purpose: 'Lead capture' },
    { element: 'Pricing/Investment', purpose: 'Qualify leads' },
    { element: 'Testimonials', purpose: 'Social proof' }
  ];

  const mistakes = [
    { mistake: 'Too many images', fix: 'Curate best work only' },
    { mistake: 'Slow loading', fix: 'Optimize images' },
    { mistake: 'No mobile design', fix: 'Responsive required' },
    { mistake: 'Hidden contact', fix: 'CTA everywhere' },
    { mistake: 'No SEO', fix: 'Optimize all pages' }
  ];

  const tips = [
    'Simple clean design',
    'Fast load times',
    'Mobile-first design',
    'Clear call to action',
    'Show only best work',
    'Include testimonials',
    'Easy contact options',
    'Regular updates'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌐 Website Tips</h1>
        <p className="text-gray-400 mb-8">Photography website essentials</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📋 Must-Have Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{e.element}</span>
                <span className="text-gray-400">{e.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">⚠️ Common Mistakes</h2>
            {mistakes.map((m, i) => (
              <div key={i} className="mb-2">
                <span className="text-red-400">{m.mistake}</span>
                <p className="text-xs text-gray-400">Fix: {m.fix}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Website Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}