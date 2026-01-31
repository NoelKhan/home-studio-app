'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function NetworkingPhotoPage() {
  const opportunities = [
    { type: 'Vendor networking', who: 'Planners, florists, venues' },
    { type: 'Photography meetups', who: 'Local photo groups' },
    { type: 'Industry events', who: 'WPPI, conventions' },
    { type: 'Online communities', who: 'Facebook groups, forums' },
    { type: 'Styled shoots', who: 'Collaborative teams' },
    { type: 'Workshops', who: 'Education, mentors' }
  ];

  const strategies = [
    { strategy: 'Give before asking', how: 'Refer, share, help' },
    { strategy: 'Follow up', how: 'Connect after meeting' },
    { strategy: 'Collaborate', how: 'Joint projects, shoots' },
    { strategy: 'Be memorable', how: 'Unique approach, value' },
    { strategy: 'Stay in touch', how: 'Regular check-ins' }
  ];

  const tips = [
    'Relationships > transactions',
    'Attend consistently',
    'Bring business cards',
    'Follow up within 48 hours',
    'Refer others freely',
    'Join local groups',
    'Collaborate on shoots',
    'Give genuine compliments'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🤝 Networking for Photographers</h1>
        <p className="text-gray-400 mb-8">Build valuable connections</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">📍 Opportunities</h2>
            {opportunities.map((o, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{o.type}</span>
                <span className="text-gray-500">{o.who}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🎯 Strategies</h2>
            {strategies.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{s.strategy}</span>
                <span className="text-gray-500">{s.how}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-teal-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Networking Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-teal-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}