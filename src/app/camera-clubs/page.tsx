'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CameraClubsPage() {
  const activities = [
    { activity: 'Monthly meetings', purpose: 'Education, critique' },
    { activity: 'Competitions', purpose: 'Challenge skills' },
    { activity: 'Photo outings', purpose: 'Shoot together' },
    { activity: 'Guest speakers', purpose: 'Learn from pros' }
  ];

  const find = [
    { source: 'PSA', info: 'Photographic Society of America' },
    { source: 'Meetup.com', info: 'Local groups' },
    { source: 'Facebook Groups', info: 'Local searches' },
    { source: 'Camera stores', info: 'Often host clubs' }
  ];

  const tips = [
    'Visit before joining',
    'Check membership fees',
    'Look for welcoming atmosphere',
    'Active participation key',
    'Volunteer to help',
    'Enter club competitions',
    'Learn from experienced members',
    'Share your knowledge too'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Camera Clubs</h1>
        <p className="text-gray-400 mb-8">Join local photographers</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📅 Typical Activities</h2>
            {activities.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{a.activity}</span>
                <span className="text-gray-400">{a.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">🔍 Where to Find</h2>
            {find.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{f.source}</span>
                <span className="text-gray-400">{f.info}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Club Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}