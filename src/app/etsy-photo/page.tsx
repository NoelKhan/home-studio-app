'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function EtsyPhotoPage() {
  const imageSlots = [
    { slot: '1st Image', purpose: 'Hero/thumbnail, most important' },
    { slot: '2nd-5th', purpose: 'Different angles, details' },
    { slot: '6th-8th', purpose: 'Lifestyle, scale, variations' },
    { slot: '9th-10th', purpose: 'Process, packaging, info' }
  ];

  const specs = [
    { spec: 'Minimum', value: '2000px shortest side' },
    { spec: 'Recommended', value: 'Square 2000x2000px' },
    { spec: 'Ratio', value: '4:3 or 1:1 best' },
    { spec: 'Format', value: 'JPG or PNG' },
    { spec: 'Style', value: 'Natural, handmade feel' }
  ];

  const tips = [
    'First image = thumbnail, make it count',
    'Show scale with common objects',
    'Natural light preferred for handmade',
    'Include packaging/unboxing shots',
    'Show variations in single listing',
    'Lifestyle shows use and size',
    'Process shots add authenticity',
    'Consistent style across shop'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🧶 Etsy Photography</h1>
        <p className="text-gray-400 mb-8">Optimize for handmade marketplace</p>

        <h2 className="text-2xl font-bold mb-4">🖼️ Image Strategy</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {imageSlots.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-orange-400">{s.slot}</h3>
              <p className="text-sm text-gray-400">{s.purpose}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📐 Technical Specs</h2>
            {specs.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{s.spec}</span>
                <span className="text-gray-300">{s.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Etsy Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}