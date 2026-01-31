'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SkillsharePage() {
  const courses = [
    { course: 'Fundamentals classes', level: 'Beginner' },
    { course: 'Lightroom mastery', level: 'Intermediate' },
    { course: 'Business of photography', level: 'All' },
    { course: 'Creative projects', level: 'All' }
  ];

  const instructors = [
    { instructor: 'Tabitha Park', focus: 'Lifestyle' },
    { instructor: 'Nigel Barker', focus: 'Portrait' },
    { instructor: 'Dale McManus', focus: 'Travel' },
    { instructor: 'Sean Tucker', focus: 'Artistic' }
  ];

  const tips = [
    'Free trial available',
    'Download for offline',
    'Do the projects',
    'Join class discussions',
    'Follow instructors',
    'Watch at 1.5x if needed',
    'Take notes',
    'Build class portfolio'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎨 Skillshare</h1>
        <p className="text-gray-400 mb-8">Creative classes platform</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📚 Course Types</h2>
            {courses.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{c.course}</span>
                <span className="text-gray-400">{c.level}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">👤 Top Instructors</h2>
            {instructors.map((i, idx) => (
              <div key={idx} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{i.instructor}</span>
                <span className="text-gray-400">{i.focus}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Skillshare Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}