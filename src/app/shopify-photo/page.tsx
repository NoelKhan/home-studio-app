'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ShopifyPhotoPage() {
  const imageTypes = [
    { type: 'Product Image', use: 'Main gallery, required' },
    { type: 'Variant Images', use: 'Color/size options' },
    { type: 'Lifestyle', use: 'Collection pages, marketing' },
    { type: 'Detail/Zoom', use: 'Feature close-ups' }
  ];

  const specs = [
    { spec: 'Max Size', value: '4472 x 4472px' },
    { spec: 'Recommended', value: '2048 x 2048px' },
    { spec: 'Aspect Ratio', value: 'Square (1:1) cleanest' },
    { spec: 'File Size', value: 'Under 20MB' },
    { spec: 'Format', value: 'JPEG, PNG, GIF, WebP' }
  ];

  const tips = [
    'Use consistent aspect ratios across store',
    'Square images work best in grids',
    'Alt text for SEO important',
    'Enable zoom for detail viewing',
    'First image = thumbnail everywhere',
    'Upload highest quality available',
    'Name files descriptively for SEO',
    'Test on mobile view'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🛍️ Shopify Photography</h1>
        <p className="text-gray-400 mb-8">Optimize for Shopify stores</p>

        <h2 className="text-2xl font-bold mb-4">📸 Image Types</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {imageTypes.map((t, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-green-400">{t.type}</h3>
              <p className="text-sm text-gray-400">{t.use}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📐 Technical Specs</h2>
            {specs.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{s.spec}</span>
                <span className="text-gray-300">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Shopify Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}