'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ClientSpotlightPage() {
  const elements = [
    { element: 'Beautiful Images', purpose: 'Show quality' },
    { element: 'Client Story', purpose: 'Emotional connection' },
    { element: 'Why They Chose You', purpose: 'Trust building' },
    { element: 'Experience Quote', purpose: 'Testimonial' },
    { element: 'Session Details', purpose: 'Inspire others' }
  ];

  const sharing = [
    { platform: 'Blog', benefit: 'SEO + portfolio' },
    { platform: 'Instagram', benefit: 'Social proof' },
    { platform: 'Newsletter', benefit: 'Engagement' },
    { platform: 'Facebook', benefit: 'Shareability' },
    { platform: 'Pinterest', benefit: 'Discovery' }
  ];

  const tips = [
    'Get permission first',
    'Ask for quote/review',
    'Tag clients (if okay)',
    'Tell their story',
    'Mix session types',
    'Update regularly',
    'Cross-promote',
    'Thank clients for sharing'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⭐ Client Spotlight</h1>
        <p className="text-gray-400 mb-8">Feature client stories</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📋 Include</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{e.element}</span>
                <span className="text-gray-400">{e.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📱 Share On</h2>
            {sharing.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{s.platform}</span>
                <span className="text-gray-400">{s.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Spotlight Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}