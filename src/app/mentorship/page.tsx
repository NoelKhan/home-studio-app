'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MentorshipPage() {
  const types = [
    { type: 'Formal program', structure: 'Scheduled, structured' },
    { type: 'Portfolio review', structure: 'One-time critique' },
    { type: 'Assisting', structure: 'Learn on set' },
    { type: 'Informal', structure: 'Coffee, advice' }
  ];

  const finding = [
    { method: 'Local photo groups', approach: 'Network events' },
    { method: 'Social media DM', approach: 'Respectful outreach' },
    { method: 'Assisting offers', approach: 'Free help = access' },
    { method: 'Workshop follow-up', approach: 'Post-event contact' }
  ];

  const tips = [
    'Be respectful of time',
    'Come prepared',
    'Ask specific questions',
    'Follow advice given',
    'Offer to help back',
    'Stay in touch',
    'Show progress',
    'Pay it forward later'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🤝 Mentorship</h1>
        <p className="text-gray-400 mb-8">Learn from experienced pros</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📋 Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{t.type}</span>
                <span className="text-gray-400">{t.structure}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🔍 Finding Mentors</h2>
            {finding.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{f.method}</span>
                <span className="text-gray-400">{f.approach}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Mentorship Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}