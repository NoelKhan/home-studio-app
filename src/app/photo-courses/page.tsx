'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoCoursesPage() {
  const platforms = [
    { platform: 'CreativeLive', focus: 'Comprehensive', price: 'Subscription' },
    { platform: 'KelbyOne', focus: 'Photography', price: '$20/mo' },
    { platform: 'PRO EDU', focus: 'High-end', price: 'Per course' },
    { platform: 'Skillshare', focus: 'Variety', price: '$14/mo' },
    { platform: 'Phlearn', focus: 'Retouching', price: '$13/mo' }
  ];

  const topics = [
    { topic: 'Lighting', level: 'All levels' },
    { topic: 'Posing', level: 'Beginner+' },
    { topic: 'Retouching', level: 'Intermediate+' },
    { topic: 'Business', level: 'All levels' },
    { topic: 'Composition', level: 'Beginner' }
  ];

  const tips = [
    'Start with fundamentals',
    'Practice immediately',
    'Take notes',
    'Join communities',
    'Set learning goals',
    'Apply to real work',
    'Review periodically',
    'Mix theory + practice'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📚 Photo Courses</h1>
        <p className="text-gray-400 mb-8">Structured learning options</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🎓 Platforms</h2>
            {platforms.map((p, i) => (
              <div key={i} className="mb-2">
                <span className="text-blue-400">{p.platform}</span>
                <p className="text-xs text-gray-400">{p.focus} | {p.price}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📖 Topics</h2>
            {topics.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{t.topic}</span>
                <span className="text-gray-400">{t.level}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-green-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Learning Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}