'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotographyCoursesPage() {
  const platforms = [
    { platform: 'Skillshare', focus: 'Creative skills' },
    { platform: 'LinkedIn Learning', focus: 'Professional' },
    { platform: 'CreativeLive', focus: 'Live workshops' },
    { platform: 'MasterClass', focus: 'Celebrity instructors' },
    { platform: 'Udemy', focus: 'Variety, affordable' }
  ];

  const topics = [
    { topic: 'Technical basics', duration: '10-20 hours' },
    { topic: 'Lighting mastery', duration: '15-30 hours' },
    { topic: 'Post-processing', duration: '20-40 hours' },
    { topic: 'Business of photo', duration: '10-20 hours' },
    { topic: 'Genre specialization', duration: 'Varies' }
  ];

  const tips = [
    'Set learning goals',
    'Practice alongside',
    'Take notes',
    'Build portfolio as you learn',
    'Join communities',
    'Complete projects',
    'Seek feedback',
    'Never stop learning'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📚 Photography Courses</h1>
        <p className="text-gray-400 mb-8">Structured learning paths</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🎓 Platforms</h2>
            {platforms.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{p.platform}</span>
                <span className="text-gray-500">{p.focus}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📖 Topics</h2>
            {topics.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{t.topic}</span>
                <span className="text-gray-500">{t.duration}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Learning Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}