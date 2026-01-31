'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PortfolioReviewPage() {
  const reviewers = [
    { reviewer: 'Industry professionals', value: 'Career guidance' },
    { reviewer: 'Photo editors', value: 'Commercial insight' },
    { reviewer: 'Gallery curators', value: 'Art market perspective' },
    { reviewer: 'Peer photographers', value: 'Technical feedback' },
    { reviewer: 'Mentors', value: 'Growth direction' }
  ];

  const criteria = [
    { criterion: 'Cohesion', assesses: 'Unified vision' },
    { criterion: 'Technical quality', assesses: 'Craft mastery' },
    { criterion: 'Storytelling', assesses: 'Narrative strength' },
    { criterion: 'Uniqueness', assesses: 'Personal voice' },
    { criterion: 'Market fit', assesses: 'Commercial viability' }
  ];

  const tips = [
    'Curate ruthlessly',
    'Show only your best',
    'Match to goals',
    'Accept feedback openly',
    'Take notes',
    'Ask specific questions',
    'Follow up on advice',
    'Review regularly'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📂 Portfolio Review</h1>
        <p className="text-gray-400 mb-8">Get expert feedback</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">👤 Reviewers</h2>
            {reviewers.map((r, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{r.reviewer}</span>
                <span className="text-gray-500">{r.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">📋 Criteria</h2>
            {criteria.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{c.criterion}</span>
                <span className="text-gray-500">{c.assesses}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Review Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-emerald-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}