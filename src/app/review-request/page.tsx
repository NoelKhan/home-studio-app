'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ReviewRequestPage() {
  const platforms = [
    { platform: 'Google Business', impact: 'High SEO value' },
    { platform: 'Facebook', impact: 'Social proof' },
    { platform: 'Yelp', impact: 'Local search' },
    { platform: 'The Knot', impact: 'Wedding clients' },
    { platform: 'WeddingWire', impact: 'Wedding clients' }
  ];

  const timing = [
    { when: 'Gallery Delivery', why: 'Peak excitement' },
    { when: 'After Viewing', why: 'Emotional high' },
    { when: '1 Week Later', why: 'Follow-up' },
    { when: 'After Print Order', why: 'Satisfaction' }
  ];

  const tips = [
    'Ask at peak happiness',
    'Make it easy (direct link)',
    'Offer incentive carefully',
    'Respond to all reviews',
    'Thank for positive ones',
    'Handle negative gracefully',
    'Share positive reviews',
    'Don\'t fake reviews'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⭐ Review Request</h1>
        <p className="text-gray-400 mb-8">Gathering client testimonials</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">📍 Platforms</h2>
            {platforms.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{p.platform}</span>
                <span className="text-gray-400">{p.impact}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">⏰ Best Timing</h2>
            {timing.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{t.when}</span>
                <span className="text-gray-400">{t.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Review Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}