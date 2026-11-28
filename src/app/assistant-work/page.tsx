'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AssistantWorkPage() {
  const roles = [
    { role: 'First assistant', tasks: 'Lighting, camera' },
    { role: 'Digital tech', tasks: 'Tethering, backup' },
    { role: 'Second assistant', tasks: 'Gear, logistics' },
    { role: 'Production assistant', tasks: 'General support' }
  ];

  const learn = [
    { skill: 'Set etiquette', importance: 'Essential' },
    { skill: 'Lighting setups', importance: 'Core skill' },
    { skill: 'Client interaction', importance: 'High' },
    { skill: 'Problem solving', importance: 'Critical' }
  ];

  const tips = [
    'Start as second assistant',
    'Learn lighting inside out',
    'Be proactive',
    'Stay off your phone',
    'Anticipate needs',
    'Build relationships',
    'Be reliable',
    'Know when to be invisible'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🤝 Assistant Work</h1>
        <p className="text-gray-400 mb-8">Learn on real sets</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">👤 Assistant Roles</h2>
            {roles.map((r, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{r.role}</span>
                <span className="text-gray-400">{r.tasks}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">📚 What You\&apos;ll Learn</h2>
            {learn.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{l.skill}</span>
                <span className="text-gray-400">{l.importance}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-rose-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Assisting Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}