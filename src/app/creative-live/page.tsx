'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CreativeLivePage() {
  const categories = [
    { category: 'Photo & Video', courses: '500+' },
    { category: 'Lighting', courses: '100+' },
    { category: 'Business', courses: '50+' },
    { category: 'Post-processing', courses: '150+' }
  ];

  const instructors = [
    { instructor: 'Sue Bryce', specialty: 'Portrait' },
    { instructor: 'Lindsay Adler', specialty: 'Fashion' },
    { instructor: 'Joel Grimes', specialty: 'Compositing' },
    { instructor: 'Jared Platt', specialty: 'Lightroom' }
  ];

  const tips = [
    'Watch live for free',
    'Interact in chat',
    'Buy courses on sale',
    'Creator Pass value',
    'Download materials',
    'Rewatch purchased courses',
    'Join community',
    'Track progress'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎥 CreativeLive</h1>
        <p className="text-gray-400 mb-8">Live online learning</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📚 Categories</h2>
            {categories.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{c.category}</span>
                <span className="text-gray-400">{c.courses} courses</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-fuchsia-400">👤 Top Instructors</h2>
            {instructors.map((i, idx) => (
              <div key={idx} className="flex justify-between text-sm mb-2">
                <span className="text-fuchsia-400">{i.instructor}</span>
                <span className="text-gray-400">{i.specialty}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-fuchsia-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 CreativeLive Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}