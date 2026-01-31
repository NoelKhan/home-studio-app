'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PackagingIdeasPage() {
  const elements = [
    { element: 'Box/Container', purpose: 'Protection + presentation' },
    { element: 'Tissue Paper', purpose: 'Cushion + elegance' },
    { element: 'Ribbon/Bow', purpose: 'Finishing touch' },
    { element: 'Branded Sticker', purpose: 'Recognition' },
    { element: 'Thank You Card', purpose: 'Personal touch' }
  ];

  const products = [
    { product: 'USB Box', style: 'Wooden or linen' },
    { product: 'Print Box', style: 'Archival quality' },
    { product: 'Album Box', style: 'Premium presentation' },
    { product: 'Mailer', style: 'Branded shipping' },
    { product: 'Gift Bag', style: 'Local delivery' }
  ];

  const tips = [
    'Unboxing is an experience',
    'Match brand aesthetic',
    'Quality over quantity',
    'Include care instructions',
    'Consider sustainability',
    'Budget in product cost',
    'Photograph your packaging',
    'Encourage sharing'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📦 Packaging Ideas</h1>
        <p className="text-gray-400 mb-8">Create unboxing experiences</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">✨ Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{e.element}</span>
                <span className="text-gray-400">{e.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📦 Products</h2>
            {products.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{p.product}</span>
                <span className="text-gray-400">{p.style}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Packaging Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}