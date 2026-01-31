'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function GraduationPhotoPage() {
  const poses = [
    { pose: 'Cap toss', setting: 'Outdoor, blue sky' },
    { pose: 'Diploma hold', setting: 'Portrait style' },
    { pose: 'Walking shot', setting: 'Campus path' },
    { pose: 'Friends group', setting: 'School landmark' }
  ];

  const locations = [
    { location: 'Campus lawn', why: 'Classic backdrop' },
    { location: 'Library steps', why: 'Academic feel' },
    { location: 'Graduation arch', why: 'Iconic' },
    { location: 'Their department', why: 'Personal' }
  ];

  const tips = [
    'Book before graduation',
    'Scout campus locations',
    'Bring safety pins',
    'Cap at angle looks better',
    'Tassel placement matters',
    'Include school colors',
    'Candid moments too',
    'Family group shots'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎓 Graduation Photos</h1>
        <p className="text-gray-400 mb-8">Celebrate their achievement</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📸 Key Poses</h2>
            {poses.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{p.pose}</span>
                <span className="text-gray-400">{p.setting}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">📍 Locations</h2>
            {locations.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{l.location}</span>
                <span className="text-gray-400">{l.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Graduation Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}