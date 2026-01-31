'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WorkshopIdeasPage() {
  const types = [
    { type: 'In-person workshop', duration: '1-3 days', size: '5-15' },
    { type: 'Online webinar', duration: '1-2 hours', size: 'Unlimited' },
    { type: 'Hands-on shooting', duration: '2-4 hours', size: '5-10' },
    { type: 'Editing session', duration: '2-3 hours', size: '10-20' },
    { type: 'Business workshop', duration: '1 day', size: '10-20' }
  ];

  const topics = [
    { topic: 'Lighting basics', audience: 'Beginners' },
    { topic: 'Portrait posing', audience: 'All levels' },
    { topic: 'Lightroom workflow', audience: 'Beginners' },
    { topic: 'Pricing strategy', audience: 'Pros' },
    { topic: 'Marketing tips', audience: 'All levels' }
  ];

  const tips = [
    'Define clear outcomes',
    'Limit group size',
    'Include hands-on time',
    'Provide materials',
    'Get feedback after',
    'Price appropriately',
    'Market early',
    'Follow up with attendees'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎨 Workshop Ideas</h1>
        <p className="text-gray-400 mb-8">Teaching and learning events</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📋 Workshop Types</h2>
            {types.map((t, i) => (
              <div key={i} className="mb-2">
                <span className="text-pink-400">{t.type}</span>
                <p className="text-xs text-gray-400">{t.duration} | Size: {t.size}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">💡 Topic Ideas</h2>
            {topics.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{t.topic}</span>
                <span className="text-gray-400">{t.audience}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Workshop Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}