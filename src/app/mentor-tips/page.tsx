'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MentorTipsPage() {
  const benefits = [
    { benefit: 'Personalized guidance', how: '1-on-1 attention' },
    { benefit: 'Faster growth', how: 'Avoid mistakes' },
    { benefit: 'Accountability', how: 'Regular check-ins' },
    { benefit: 'Industry insights', how: 'Real experience' },
    { benefit: 'Network access', how: 'Connections' }
  ];

  const findingMentor = [
    { where: 'Local photographers', approach: 'Coffee meeting' },
    { where: 'Online communities', approach: 'Build relationship' },
    { where: 'Workshops', approach: 'Follow up after' },
    { where: 'Social media', approach: 'Engage consistently' }
  ];

  const tips = [
    'Be specific about goals',
    'Respect their time',
    'Come prepared',
    'Implement feedback',
    'Show gratitude',
    'Be coachable',
    'Ask good questions',
    'Pay it forward later'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👨‍🏫 Mentor Tips</h1>
        <p className="text-gray-400 mb-8">Learn from experience</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">✅ Benefits</h2>
            {benefits.map((b, i) => (
              <div key={i} className="mb-2">
                <span className="text-green-400">{b.benefit}</span>
                <p className="text-xs text-gray-400">{b.how}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🔍 Finding a Mentor</h2>
            {findingMentor.map((f, i) => (
              <div key={i} className="mb-2">
                <span className="text-blue-400">{f.where}</span>
                <p className="text-xs text-gray-400">{f.approach}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Mentorship Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}