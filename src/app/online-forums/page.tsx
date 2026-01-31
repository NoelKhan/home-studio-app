'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function OnlineForumsPage() {
  const forums = [
    { forum: 'Fred Miranda', focus: 'General photography' },
    { forum: 'DPReview', focus: 'Gear & techniques' },
    { forum: 'Photography-on-the.net', focus: 'Discussions' },
    { forum: 'Photo.net', focus: 'Critique & learning' }
  ];

  const benefits = [
    { benefit: 'Expert advice', value: '24/7 access' },
    { benefit: 'Gear reviews', value: 'Real users' },
    { benefit: 'Technique tips', value: 'Detailed guides' },
    { benefit: 'Critique', value: 'Honest feedback' }
  ];

  const tips = [
    'Read rules first',
    'Search before asking',
    'Be specific in questions',
    'Give back to community',
    'Ignore trolls',
    'Share your progress',
    'Build reputation',
    'Stay positive'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💬 Online Forums</h1>
        <p className="text-gray-400 mb-8">Discuss photography</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🌐 Popular Forums</h2>
            {forums.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{f.forum}</span>
                <span className="text-gray-400">{f.focus}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">✨ Benefits</h2>
            {benefits.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{b.benefit}</span>
                <span className="text-gray-400">{b.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Forum Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}