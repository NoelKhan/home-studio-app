'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AiToolsPage() {
  const categories = [
    { category: 'Enhancement', tools: 'Topaz, DxO, ON1' },
    { category: 'Editing', tools: 'Luminar, PS AI' },
    { category: 'Culling', tools: 'Aftershoot, Narrative' },
    { category: 'Generation', tools: 'Midjourney, DALL-E' }
  ];

  const comparison = [
    { aspect: 'Learning curve', varies: 'Tool-dependent' },
    { aspect: 'Price', varies: '$0-$300+' },
    { aspect: 'Speed', varies: 'GPU matters' },
    { aspect: 'Quality', varies: 'Use case specific' }
  ];

  const tips = [
    'Try free trials first',
    'Match to your needs',
    'GPU improves speed',
    'Updates frequent',
    'Community support',
    'Combine tools wisely',
    'Subscription vs one-time',
    'Check system requirements'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🧰 AI Tools Overview</h1>
        <p className="text-gray-400 mb-8">Complete AI tool landscape</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📁 Categories</h2>
            {categories.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{c.category}</span>
                <span className="text-gray-400">{c.tools}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📊 Comparison Factors</h2>
            {comparison.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{c.aspect}</span>
                <span className="text-gray-400">{c.varies}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Tool Selection Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}