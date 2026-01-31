'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FacebookMarketingPage() {
  const content = [
    { type: 'Session Reveals', purpose: 'Show work quality' },
    { type: 'Behind Scenes', purpose: 'Personal connection' },
    { type: 'Tips/Education', purpose: 'Value add' },
    { type: 'Client Stories', purpose: 'Social proof' },
    { type: 'Mini Sessions', purpose: 'Urgency/offers' }
  ];

  const features = [
    { feature: 'Business Page', use: 'Professional presence' },
    { feature: 'Groups', use: 'Community building' },
    { feature: 'Events', use: 'Mini sessions' },
    { feature: 'Reviews', use: 'Social proof' },
    { feature: 'Messenger', use: 'Client contact' }
  ];

  const tips = [
    'Complete business profile',
    'Post 3-5 times weekly',
    'Video gets most reach',
    'Engage in local groups',
    'Use Facebook Events',
    'Collect reviews actively',
    'Consider boosted posts',
    'Link to website'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📘 Facebook Marketing</h1>
        <p className="text-gray-400 mb-8">Social media presence</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📱 Content Ideas</h2>
            {content.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{c.type}</span>
                <span className="text-gray-400">{c.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">✨ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{f.feature}</span>
                <span className="text-gray-400">{f.use}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Facebook Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}