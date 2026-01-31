'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function EngagementTipsPage() {
  const tactics = [
    { tactic: 'Reply to all comments', impact: 'Build community' },
    { tactic: 'Ask questions in captions', impact: 'Drive responses' },
    { tactic: 'Use polls/quizzes', impact: 'Interactive content' },
    { tactic: 'Go live regularly', impact: 'Real-time connection' },
    { tactic: 'DM thank yous', impact: 'Personal touch' }
  ];

  const metrics = [
    { metric: 'Comments', good: 'Quality > quantity' },
    { metric: 'Saves', good: 'Content value' },
    { metric: 'Shares', good: 'Viral potential' },
    { metric: 'DMs', good: 'Lead generation' },
    { metric: 'Story replies', good: 'Warm engagement' }
  ];

  const tips = [
    'Engage before posting',
    'Respond within 1 hour',
    'Ask genuine questions',
    'Share others\' content',
    'Be authentically you',
    'Create saveable content',
    'Use calls to action',
    'Build real relationships'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💬 Engagement Tips</h1>
        <p className="text-gray-400 mb-8">Building real connections</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">🎯 Tactics</h2>
            {tactics.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{t.tactic}</span>
                <span className="text-gray-500">{t.impact}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">📊 Metrics</h2>
            {metrics.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{m.metric}</span>
                <span className="text-gray-500">{m.good}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Engagement Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}