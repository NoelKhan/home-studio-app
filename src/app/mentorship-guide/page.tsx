'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MentorshipGuidePage() {
  const finding = [
    { method: 'Local photographers', approach: 'Reach out directly' },
    { method: 'Online communities', approach: 'Active participation' },
    { method: 'Photo organizations', approach: 'Mentorship programs' },
    { method: 'Photo assistants', approach: 'Work for pros' },
    { method: 'Internships', approach: 'Formal programs' }
  ];

  const beingMentor = [
    { quality: 'Teaching ability', importance: 'Clear communication' },
    { quality: 'Patience', importance: 'Allow mistakes' },
    { quality: 'Generosity', importance: 'Share knowledge' },
    { quality: 'Experience', importance: 'Real-world insights' },
    { quality: 'Network', importance: 'Open doors' }
  ];

  const tips = [
    'Be humble and eager',
    'Respect their time',
    'Come prepared',
    'Show initiative',
    'Apply feedback',
    'Give back eventually',
    'Long-term relationships',
    'Invaluable guidance'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🤝 Mentorship Guide</h1>
        <p className="text-gray-400 mb-8">Learning from experienced photographers</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🔍 Finding Mentors</h2>
            {finding.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{f.method}</span>
                <span className="text-gray-500">{f.approach}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">👨‍🏫 Mentor Qualities</h2>
            {beingMentor.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{b.quality}</span>
                <span className="text-gray-500">{b.importance}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Mentorship Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}