'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AmazonPhotoPage() {
  const imageSlots = [
    { slot: 'Main Image', requirement: 'Pure white bg (255,255,255), product only' },
    { slot: 'Slot 2-6', requirement: 'Features, benefits, in-use' },
    { slot: 'Slot 7', requirement: 'Lifestyle or comparison' },
    { slot: 'Slot 8-9', requirement: 'Size chart, instructions' }
  ];

  const techSpecs = [
    { spec: 'Minimum Size', value: '1000px (zoom enabled)' },
    { spec: 'Recommended', value: '2000px+ longest side' },
    { spec: 'Max File Size', value: '10MB' },
    { spec: 'Format', value: 'JPEG, PNG, GIF, TIFF' },
    { spec: 'Color Mode', value: 'sRGB' },
    { spec: 'Product Fill', value: '85% of frame' }
  ];

  const tips = [
    'Main image must be pure white background',
    'No text, logos, or watermarks on main',
    'Product must fill 85% of image',
    'Show scale in secondary images',
    'Include infographics for features',
    'Lifestyle shows use case',
    'Comparison charts work well',
    'Test different main images'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📦 Amazon Photography</h1>
        <p className="text-gray-400 mb-8">Meet Amazon listing requirements</p>

        <h2 className="text-2xl font-bold mb-4">🖼️ Image Slots</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {imageSlots.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-orange-400">{s.slot}</h3>
              <p className="text-sm text-gray-400">{s.requirement}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📐 Technical Specs</h2>
            {techSpecs.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{t.spec}</span>
                <span className="text-gray-300">{t.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Amazon Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}