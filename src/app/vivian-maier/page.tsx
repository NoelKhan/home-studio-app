'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function VivianMaierPage() {
  const facts = [
    { fact: 'Born', detail: '1926, New York' },
    { fact: 'Known for', detail: 'Street, self-portraits' },
    { fact: 'Camera', detail: 'Rolleiflex TLR' },
    { fact: 'Discovery', detail: 'Posthumous in 2007' }
  ];

  const legacy = [
    { aspect: 'Photos', detail: '150,000+ negatives' },
    { aspect: 'Style', detail: 'Intimate street moments' },
    { aspect: 'Subject', detail: 'Chicago & NYC streets' },
    { aspect: 'Story', detail: 'Nanny who never showed work' }
  ];

  const lessons = [
    'Shoot for yourself',
    'Quantity builds skill',
    'Observe quietly',
    'Find beauty in ordinary',
    'Self-portraits matter',
    'Don\'t seek validation',
    'Medium format magic',
    'Document your era'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔍 Vivian Maier</h1>
        <p className="text-gray-400 mb-8">The secret street master</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📋 Quick Facts</h2>
            {facts.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{f.fact}</span>
                <span className="text-gray-400">{f.detail}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">✨ Legacy</h2>
            {legacy.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{l.aspect}</span>
                <span className="text-gray-400">{l.detail}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Maier Lessons</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {lessons.map((l, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{l}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}