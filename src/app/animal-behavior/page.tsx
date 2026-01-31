'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AnimalBehaviorPage() {
  const behaviors = [
    { behavior: 'Feeding', photo: 'Action, interaction' },
    { behavior: 'Hunting', photo: 'Peak drama' },
    { behavior: 'Mating', photo: 'Display, courtship' },
    { behavior: 'Parenting', photo: 'Tender moments' },
    { behavior: 'Playing', photo: 'Joy, personality' }
  ];

  const cues = [
    { cue: 'Body posture', meaning: 'Alert, relaxed, threat' },
    { cue: 'Ear position', meaning: 'Attention direction' },
    { cue: 'Eye contact', meaning: 'Awareness of you' },
    { cue: 'Vocalizations', meaning: 'Alarm, communication' },
    { cue: 'Movement speed', meaning: 'Comfort level' }
  ];

  const tips = [
    'Study before shooting',
    'Learn species habits',
    'Predict behaviors',
    'Read body language',
    'Know active times',
    'Seasonal patterns',
    'Patience pays off',
    'Anticipate action'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🦊 Animal Behavior</h1>
        <p className="text-gray-400 mb-8">Understanding subjects</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">📷 Key Behaviors</h2>
            {behaviors.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{b.behavior}</span>
                <span className="text-gray-500">{b.photo}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">👀 Body Language</h2>
            {cues.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{c.cue}</span>
                <span className="text-gray-500">{c.meaning}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Behavior Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-rose-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}