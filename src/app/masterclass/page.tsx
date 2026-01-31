'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MasterclassPage() {
  const instructors = [
    { instructor: 'Annie Leibovitz', topic: 'Portrait photography' },
    { instructor: 'Jimmy Chin', topic: 'Adventure photography' },
    { instructor: 'Tyler Mitchell', topic: 'Fashion photography' },
    { instructor: 'David LaChapelle', topic: 'Creative direction' }
  ];

  const features = [
    { feature: 'High production', benefit: 'Cinematic quality' },
    { feature: 'Celebrity instructors', benefit: 'Industry insights' },
    { feature: 'Downloadable workbooks', benefit: 'Study materials' },
    { feature: 'Community', benefit: 'Peer interaction' }
  ];

  const tips = [
    'Watch for philosophy',
    'Take detailed notes',
    'Study lighting setups',
    'Pause and sketch',
    'Rewatch key sections',
    'Join community hub',
    'Apply techniques immediately',
    'Worth annual subscription'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎬 MasterClass</h1>
        <p className="text-gray-400 mb-8">Learn from legends</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📸 Photo Instructors</h2>
            {instructors.map((i, idx) => (
              <div key={idx} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{i.instructor}</span>
                <span className="text-gray-400">{i.topic}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">✨ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{f.feature}</span>
                <span className="text-gray-400">{f.benefit}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 MasterClass Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}