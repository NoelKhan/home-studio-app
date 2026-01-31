'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FormatPortfolioPage() {
  const features = [
    { feature: 'Clean Design', benefit: 'Focus on images' },
    { feature: 'Themes', benefit: 'Quick setup' },
    { feature: 'Client Proofing', benefit: 'Galleries' },
    { feature: 'Store', benefit: 'Print sales' },
    { feature: 'Blog', benefit: 'Content' }
  ];

  const plans = [
    { plan: 'Basic', price: '$6/mo', pages: '15' },
    { plan: 'Pro', price: '$12/mo', pages: '100' },
    { plan: 'Unlimited', price: '$25/mo', pages: 'Unlimited' }
  ];

  const tips = [
    'Use full-bleed layouts',
    'Minimize text',
    'Curate tightly',
    'Consistent editing style',
    'Fast load times',
    'Mobile preview check',
    'Use client proofing',
    'Regular portfolio updates'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎨 Format Portfolio</h1>
        <p className="text-gray-400 mb-8">Minimalist portfolio platform</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">✨ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{f.feature}</span>
                <span className="text-gray-400">{f.benefit}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">💰 Plans</h2>
            {plans.map((p, i) => (
              <div key={i} className="mb-2">
                <span className="text-green-400">{p.plan}: {p.price}</span>
                <p className="text-xs text-gray-400">{p.pages} pages</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Format Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-rose-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}