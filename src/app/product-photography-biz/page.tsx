'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ProductPhotographyBizPage() {
  const niches = [
    { niche: 'E-commerce', clients: 'Online sellers', rate: '$25-100/product' },
    { niche: 'Amazon/marketplace', clients: 'FBA sellers', rate: '$20-75/product' },
    { niche: 'Food/beverage', clients: 'Restaurants, brands', rate: '$150-500/image' },
    { niche: 'Jewelry', clients: 'Jewelers, Etsy', rate: '$30-150/piece' },
    { niche: 'Fashion/apparel', clients: 'Clothing brands', rate: '$50-200/look' }
  ];

  const pricing = [
    { model: 'Per product', best: 'Simple items, volume' },
    { model: 'Per image', best: 'Complex, styled shots' },
    { model: 'Day rate', best: 'Large catalogs' },
    { model: 'Retainer', best: 'Ongoing clients' },
    { model: 'Package tiers', best: 'Different needs' }
  ];

  const tips = [
    'Specialize in a niche',
    'Invest in tabletop gear',
    'Batch similar products',
    'Template editing workflow',
    'Offer white background + lifestyle',
    'Amazon requirements knowledge',
    'Volume = efficiency',
    'Retainer clients = stability'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📦 Product Photography Business</h1>
        <p className="text-gray-400 mb-8">Commercial product work</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">🎯 Niches & Rates</h2>
            {niches.map((n, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-violet-400">{n.niche}: {n.rate}</div>
                <div className="text-gray-500">{n.clients}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">💵 Pricing Models</h2>
            {pricing.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{p.model}</span>
                <span className="text-gray-500">{p.best}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Product Biz Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}