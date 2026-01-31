'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MuseumPhotoPage() {
  const subjects = [
    { subject: 'Architecture', approach: 'Building as art' },
    { subject: 'Exhibits', approach: 'Context, lighting' },
    { subject: 'Details', approach: 'Close-ups, isolate' },
    { subject: 'People', approach: 'Interaction, scale' },
    { subject: 'Abstract', approach: 'Shapes, lines' }
  ];

  const rules = [
    { rule: 'Check policies', varies: 'Flash, tripod, video' },
    { rule: 'No flash usually', why: 'Protects artwork' },
    { rule: 'Tripod often banned', why: 'Space, safety' },
    { rule: 'Some areas restricted', why: 'Copyright, loans' },
    { rule: 'Be respectful', why: 'Others enjoying too' }
  ];

  const tips = [
    'Check rules before going',
    'High ISO is your friend',
    'Stabilization helps',
    'Avoid reflections',
    'Off-angle reduces glare',
    'Include visitors for scale',
    'Focus on architecture',
    'Quiet shutter modes'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏛️ Museum Photography</h1>
        <p className="text-gray-400 mb-8">Cultural spaces</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">📷 Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{s.subject}</span>
                <span className="text-gray-500">{s.approach}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📋 Common Rules</h2>
            {rules.map((r, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{r.rule}</span>
                <span className="text-gray-500">{r.varies || r.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Museum Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-indigo-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}