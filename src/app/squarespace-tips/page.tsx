'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SquarespaceTipsPage() {
  const pros = [
    'Beautiful templates',
    'Built-in SEO tools',
    'E-commerce ready',
    'Reliable hosting',
    'Customer support',
    '24/7 uptime'
  ];

  const cons = [
    'Limited customization',
    'Learning curve',
    'Monthly cost adds up',
    'Template switching limited'
  ];

  const templates = [
    { name: 'Brine', style: 'Modern, flexible' },
    { name: 'Pacific', style: 'Bold, full-width' },
    { name: 'Avenue', style: 'Clean, minimal' },
    { name: 'Bedford', style: 'Business-focused' }
  ];

  const tips = [
    'Start with Brine family',
    'Use summary blocks',
    'Optimize images before upload',
    'Enable AMP for blog',
    'Add custom CSS for tweaks',
    'Use scheduling for posts',
    'Connect Google Analytics',
    'Set up 301 redirects'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⬛ Squarespace Tips</h1>
        <p className="text-gray-400 mb-8">Website builder guide</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">✅ Pros</h2>
            {pros.map((p, i) => <div key={i} className="text-sm mb-1"><span className="text-green-400">•</span> {p}</div>)}
            <h2 className="text-xl font-bold mb-4 mt-4 text-red-400">❌ Cons</h2>
            {cons.map((c, i) => <div key={i} className="text-sm mb-1"><span className="text-red-400">•</span> {c}</div>)}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📐 Best Templates</h2>
            {templates.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.name}</span>
                <span className="text-gray-400">{t.style}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Squarespace Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-white">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}