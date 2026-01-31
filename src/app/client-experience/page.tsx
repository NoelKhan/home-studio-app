'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ClientExperiencePage() {
  const touchpoints = [
    { point: 'First inquiry', experience: 'Quick response' },
    { point: 'Booking', experience: 'Easy process' },
    { point: 'Session day', experience: 'Fun, comfortable' },
    { point: 'Delivery', experience: 'Exciting reveal' }
  ];

  const elements = [
    { element: 'Communication', why: 'Build trust' },
    { element: 'Expectation setting', why: 'Avoid issues' },
    { element: 'Personal touches', why: 'Memorable' },
    { element: 'Follow-up', why: 'Referrals' }
  ];

  const tips = [
    'Respond quickly',
    'Be organized',
    'Over-communicate',
    'Personalize experience',
    'Exceed expectations',
    'Ask for feedback',
    'Handle issues gracefully',
    'Thank clients sincerely'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💎 Client Experience</h1>
        <p className="text-gray-400 mb-8">Exceed expectations</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">📍 Touchpoints</h2>
            {touchpoints.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{t.point}</span>
                <span className="text-gray-400">{t.experience}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">✨ Key Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{e.element}</span>
                <span className="text-gray-400">{e.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Experience Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-emerald-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}