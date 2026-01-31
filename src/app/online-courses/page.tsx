'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function OnlineCoursesPage() {
  const platforms = [
    { platform: 'Skillshare', type: 'Subscription, varied' },
    { platform: 'CreativeLive', type: 'Pro instructors' },
    { platform: 'KelbyOne', type: 'Photo focused' },
    { platform: 'Udemy', type: 'One-time purchase' }
  ];

  const topics = [
    { topic: 'Lightroom mastery', duration: '10-20 hours' },
    { topic: 'Portrait lighting', duration: '5-10 hours' },
    { topic: 'Business of photography', duration: '5-15 hours' },
    { topic: 'Post-processing', duration: '10-30 hours' }
  ];

  const tips = [
    'Free trials first',
    'Complete courses fully',
    'Practice assignments',
    'Build on fundamentals',
    'Mix platforms',
    'Check instructor credentials',
    'Reviews before buying',
    'Skill-specific over general'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎓 Online Courses</h1>
        <p className="text-gray-400 mb-8">Structured learning paths</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🏫 Platforms</h2>
            {platforms.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{p.platform}</span>
                <span className="text-gray-400">{p.type}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">📋 Popular Topics</h2>
            {topics.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{t.topic}</span>
                <span className="text-gray-400">{t.duration}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Course Selection Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}