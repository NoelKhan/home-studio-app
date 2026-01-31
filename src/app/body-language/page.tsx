'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BodyLanguagePage() {
  const stances = [
    { stance: 'Weight Shifted', effect: 'Creates S-curve, relaxed' },
    { stance: 'Angled to Camera', effect: 'More slimming' },
    { stance: 'Lean Forward', effect: 'Engaged, confident' },
    { stance: 'One Foot Forward', effect: 'Dynamic, approachable' },
    { stance: 'Squared Up', effect: 'Powerful, direct' }
  ];

  const mood = [
    { emotion: 'Confident', body: 'Shoulders back, chin up' },
    { emotion: 'Relaxed', body: 'Weight shifted, soft curves' },
    { emotion: 'Vulnerable', body: 'Arms close, turned slightly' },
    { emotion: 'Playful', body: 'Movement, asymmetry' },
    { emotion: 'Mysterious', body: 'Partial turn, indirect gaze' }
  ];

  const tips = [
    'Body angle affects perceived size',
    'Movement creates natural poses',
    'Asymmetry is more interesting',
    'Tension shows in shoulders',
    'Direct shoulders for power poses',
    'Create space with arms',
    'Lean away from camera to slim',
    'Check for awkward limb angles'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🧍 Body Language</h1>
        <p className="text-gray-400 mb-8">Convey emotion through posture</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🚶 Stances</h2>
            {stances.map((s, i) => (
              <div key={i} className="mb-2">
                <span className="text-blue-400 font-semibold">{s.stance}</span>
                <p className="text-xs text-gray-400">{s.effect}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">💭 Mood Expression</h2>
            {mood.map((m, i) => (
              <div key={i} className="mb-2">
                <span className="text-purple-400 font-semibold">{m.emotion}</span>
                <p className="text-xs text-gray-400">{m.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Body Language Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}