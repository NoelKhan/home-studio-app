'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FacebookPhotoPage() {
  const features = [
    { feature: 'Business page', use: 'Professional presence' },
    { feature: 'Groups', use: 'Community building' },
    { feature: 'Events', use: 'Mini sessions, workshops' },
    { feature: 'Marketplace', use: 'Local services' },
    { feature: 'Reviews', use: 'Social proof' },
    { feature: 'Messenger', use: 'Client communication' }
  ];

  const content = [
    { type: 'Portfolio posts', engagement: 'Medium' },
    { type: 'Behind the scenes', engagement: 'High' },
    { type: 'Client spotlights', engagement: 'High' },
    { type: 'Live videos', engagement: 'Very high' },
    { type: 'Albums', engagement: 'Medium' }
  ];

  const tips = [
    'Complete business page',
    'Join local groups',
    'Respond quickly',
    'Ask for reviews',
    'Use Facebook Ads',
    'Post native video',
    'Create events',
    'Build community'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👥 Facebook for Photographers</h1>
        <p className="text-gray-400 mb-8">Reach local clients</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🔧 Key Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{f.feature}</span>
                <span className="text-gray-500">{f.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">📝 Content Types</h2>
            {content.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{c.type}</span>
                <span className="text-gray-500">Engagement: {c.engagement}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Facebook Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}