'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function OnlineLearningPage() {
  const free = [
    { resource: 'YouTube', type: 'Videos' },
    { resource: 'Blogs', type: 'Articles' },
    { resource: 'Reddit r/photography', type: 'Community' },
    { resource: 'Podcasts', type: 'Audio' },
    { resource: 'Forums', type: 'Discussion' }
  ];

  const paid = [
    { resource: 'Online Courses', type: 'Structured' },
    { resource: 'Workshops', type: 'Live sessions' },
    { resource: 'Mentorship', type: '1-on-1' },
    { resource: 'Masterclasses', type: 'Expert-led' }
  ];

  const tips = [
    'Mix free and paid',
    'Set schedule',
    'Join communities',
    'Practice daily',
    'Document progress',
    'Ask questions',
    'Share your work',
    'Stay consistent'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎓 Online Learning</h1>
        <p className="text-gray-400 mb-8">Digital education resources</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🆓 Free Resources</h2>
            {free.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{f.resource}</span>
                <span className="text-gray-400">{f.type}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">💰 Paid Resources</h2>
            {paid.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{p.resource}</span>
                <span className="text-gray-400">{p.type}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Learning Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}