'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function EditorialPhotoPage() {
  const characteristics = [
    { trait: 'Story-driven', desc: 'Narrative through images' },
    { trait: 'Conceptual', desc: 'Theme or message' },
    { trait: 'Series format', desc: 'Multiple images together' },
    { trait: 'Creative freedom', desc: 'Artistic expression' },
    { trait: 'Publication focus', desc: 'Magazine, online features' }
  ];

  const types = [
    { type: 'Fashion editorial', where: 'Magazines, lookbooks' },
    { type: 'Beauty editorial', where: 'Beauty publications' },
    { type: 'Portrait editorial', where: 'Profile features' },
    { type: 'Documentary editorial', where: 'News, features' },
    { type: 'Conceptual editorial', where: 'Art magazines' }
  ];

  const tips = [
    'Develop a concept',
    'Create mood boards',
    'Build creative team',
    'Plan every detail',
    'Shoot for the spread',
    'Variety = options',
    'Post-production vision',
    'Build publication relationships'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📰 Editorial Photography</h1>
        <p className="text-gray-400 mb-8">Stories for publications</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">✨ Characteristics</h2>
            {characteristics.map((c, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-violet-400">{c.trait}</div>
                <div className="text-gray-500">{c.desc}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📋 Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{t.type}</span>
                <span className="text-gray-500">{t.where}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Editorial Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}