'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoChallengesPage() {
  const challenges = [
    { name: '365 Project', desc: 'Photo every day for a year' },
    { name: '52 Week', desc: 'Weekly themed project' },
    { name: 'Monthly Theme', desc: 'One topic per month' },
    { name: 'Inktober style', desc: 'Daily prompts' },
    { name: '100 Strangers', desc: 'Portrait challenge' }
  ];

  const benefits = [
    { benefit: 'Consistency', result: 'Better habits' },
    { benefit: 'Creativity', result: 'Push boundaries' },
    { benefit: 'Skill building', result: 'Faster growth' },
    { benefit: 'Portfolio growth', result: 'More work' },
    { benefit: 'Community', result: 'Connection' }
  ];

  const tips = [
    'Choose realistic commitment',
    'Join a group',
    'Share your progress',
    'Don\'t stress perfection',
    'Learn from misses',
    'Try new techniques',
    'Document your growth',
    'Celebrate completion'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎯 Photo Challenges</h1>
        <p className="text-gray-400 mb-8">Growth through practice</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">🏆 Popular Challenges</h2>
            {challenges.map((c, i) => (
              <div key={i} className="mb-2">
                <span className="text-rose-400">{c.name}</span>
                <p className="text-xs text-gray-400">{c.desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">✅ Benefits</h2>
            {benefits.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{b.benefit}</span>
                <span className="text-gray-400">{b.result}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Challenge Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-rose-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}