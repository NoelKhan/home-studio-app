'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FlickrGroupsPage() {
  const groups = [
    { group: 'Explore This', members: '150K+' },
    { group: 'Photography Critique', members: '80K+' },
    { group: 'Portrait Photography', members: '60K+' },
    { group: 'Black & White', members: '50K+' }
  ];

  const features = [
    { feature: 'Photo pools', benefit: 'Curated galleries' },
    { feature: 'Discussions', benefit: 'Learn & share' },
    { feature: 'Critique circles', benefit: 'Get feedback' },
    { feature: 'Challenges', benefit: 'Stay motivated' }
  ];

  const tips = [
    'Join active groups',
    'Participate in discussions',
    'Follow pool rules',
    'Give thoughtful feedback',
    'Post your best work',
    'Enter group contests',
    'Network with members',
    'Stay active regularly'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📘 Flickr Groups</h1>
        <p className="text-gray-400 mb-8">Photo sharing community</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">🔥 Popular Groups</h2>
            {groups.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{g.group}</span>
                <span className="text-gray-400">{g.members}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-fuchsia-400">✨ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-fuchsia-400">{f.feature}</span>
                <span className="text-gray-400">{f.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-fuchsia-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Flickr Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}