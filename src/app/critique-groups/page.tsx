'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CritiqueGroupsPage() {
  const formats = [
    { format: 'Online forums', pros: 'Flexible, global' },
    { format: 'Facebook groups', pros: 'Easy access' },
    { format: 'Local meetups', pros: 'In-person feedback' },
    { format: 'Paid communities', pros: 'Quality feedback' },
    { format: 'Workshop groups', pros: 'Structured' }
  ];

  const guidelines = [
    { rule: 'Be specific', why: 'Actionable feedback' },
    { rule: 'Be constructive', why: 'Help growth' },
    { rule: 'Be respectful', why: 'Safe space' },
    { rule: 'Be open', why: 'Accept criticism' },
    { rule: 'Be consistent', why: 'Regular participation' }
  ];

  const tips = [
    'Find your level',
    'Give quality feedback',
    'Ask specific questions',
    'Don\'t take it personally',
    'Implement suggestions',
    'Track your progress',
    'Help others grow',
    'Stay consistent'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💬 Critique Groups</h1>
        <p className="text-gray-400 mb-8">Feedback and growth</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📋 Formats</h2>
            {formats.map((f, i) => (
              <div key={i} className="mb-2">
                <span className="text-purple-400">{f.format}</span>
                <p className="text-xs text-gray-400">{f.pros}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📜 Guidelines</h2>
            {guidelines.map((g, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{g.rule}</span>
                <span className="text-gray-400">{g.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Critique Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}