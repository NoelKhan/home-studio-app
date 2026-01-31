'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CloudspotTipsPage() {
  const features = [
    { feature: 'Unlimited Storage', benefit: 'No limits' },
    { feature: 'Beautiful Galleries', benefit: 'Client wow' },
    { feature: 'Mobile Apps', benefit: 'Easy access' },
    { feature: 'Print Store', benefit: 'Sales' },
    { feature: 'Contracts', benefit: 'Booking' }
  ];

  const pros = [
    'Unlimited photo storage',
    'Clean modern design',
    'Client mobile app',
    'Good customer support',
    'Fair pricing'
  ];

  const tips = [
    'Use gallery password',
    'Customize branding',
    'Set expiration dates',
    'Enable social sharing',
    'Use favorites feature',
    'Integrate print store',
    'Track gallery views',
    'Send reminder emails'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">☁️ CloudSpot Tips</h1>
        <p className="text-gray-400 mb-8">Gallery delivery platform</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-sky-400">✨ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-sky-400">{f.feature}</span>
                <span className="text-gray-400">{f.benefit}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">✅ Pros</h2>
            {pros.map((p, i) => <div key={i} className="text-sm mb-1"><span className="text-green-400">•</span> {p}</div>)}
          </div>
        </div>

        <div className="bg-gradient-to-r from-sky-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 CloudSpot Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-sky-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}