'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function GoogleBusinessPage() {
  const setup = [
    { step: 'Claim/create listing', why: 'Verify ownership' },
    { step: 'Complete all info', why: 'Categories, hours, services' },
    { step: 'Add photos', why: 'Portfolio, studio, headshot' },
    { step: 'Write description', why: 'Keywords, services' },
    { step: 'Set service area', why: 'Geographic targeting' },
    { step: 'Enable messaging', why: 'Easy contact' }
  ];

  const optimize = [
    { action: 'Get reviews', impact: 'Trust + rankings' },
    { action: 'Respond to reviews', impact: 'Engagement signal' },
    { action: 'Post updates', impact: 'Fresh content' },
    { action: 'Add services', impact: 'Feature in searches' },
    { action: 'Q&A section', impact: 'Answer common questions' }
  ];

  const tips = [
    'Complete 100% of profile',
    'Use real photos only',
    'Ask every client for review',
    'Respond to all reviews',
    'Post weekly updates',
    'Add service menu',
    'Include booking link',
    'Monitor insights'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📍 Google Business Profile</h1>
        <p className="text-gray-400 mb-8">Local search visibility</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🔧 Setup Steps</h2>
            {setup.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{s.step}</span>
                <span className="text-gray-500">{s.why}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-sky-400">📈 Optimization</h2>
            {optimize.map((o, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-sky-400">{o.action}</span>
                <span className="text-gray-500">{o.impact}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-sky-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 GBP Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}