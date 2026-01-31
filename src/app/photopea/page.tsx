'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotopeaPage() {
  const features = [
    { feature: 'PSD support', quality: 'Full layers' },
    { feature: 'RAW editing', quality: 'Camera Raw' },
    { feature: 'Vectors', quality: 'AI/EPS support' },
    { feature: 'Templates', quality: 'Built-in' }
  ];

  const benefits = [
    { benefit: 'Browser-based', means: 'No install' },
    { benefit: 'Free tier', means: 'With ads' },
    { benefit: 'Premium', means: '$5/mo ad-free' },
    { benefit: 'Chromebook', means: 'Works great' }
  ];

  const tips = [
    'Photoshop clone in browser',
    'PSD files work',
    'Keyboard shortcuts same',
    'Save to cloud/local',
    'Works offline (PWA)',
    'Layer support full',
    'Smart objects work',
    'Great for quick edits'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌐 Photopea</h1>
        <p className="text-gray-400 mb-8">Free browser-based Photoshop</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">⭐ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{f.feature}</span>
                <span className="text-gray-400">{f.quality}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">✨ Benefits</h2>
            {benefits.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{b.benefit}</span>
                <span className="text-gray-400">{b.means}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-rose-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Photopea Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}