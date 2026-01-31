'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoCullingPage() {
  const ratings = [
    { rating: '1 Star', meaning: 'Reject - delete candidate' },
    { rating: '2 Star', meaning: 'Below average, maybe' },
    { rating: '3 Star', meaning: 'Acceptable, good' },
    { rating: '4 Star', meaning: 'Strong contender' },
    { rating: '5 Star', meaning: 'Best of shoot, hero' }
  ];

  const passMethod = [
    { pass: 'First Pass', action: 'Quick rejects (out of focus, blinks)', time: 'Fast, 1-2 sec/image' },
    { pass: 'Second Pass', action: 'Pick best from similar groups', time: 'Medium, compare' },
    { pass: 'Third Pass', action: 'Final selects, reduce to deliverables', time: 'Thoughtful' }
  ];

  const tips = [
    'Cull before editing - save time',
    'Use large thumbnails or loupe',
    'Be ruthless on first pass',
    'Compare similar shots side by side',
    'Use Photo Mechanic for speed',
    'Color labels for categories',
    'Keyboard shortcuts essential',
    'Sleep on final decisions'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🗂️ Photo Culling</h1>
        <p className="text-gray-400 mb-8">Select the best images efficiently</p>

        <h2 className="text-2xl font-bold mb-4">⭐ Rating System</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          {ratings.map((r, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4 text-center">
              <h3 className="font-semibold text-yellow-400">{r.rating}</h3>
              <p className="text-xs text-gray-400">{r.meaning}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">🔄 Multi-Pass Method</h2>
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {passMethod.map((p, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{p.pass}</h3>
              <p className="text-sm text-gray-400">{p.action}</p>
              <p className="text-xs text-cyan-400">{p.time}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Culling Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}