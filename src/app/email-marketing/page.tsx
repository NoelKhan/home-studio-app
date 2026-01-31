'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function EmailMarketingPage() {
  const types = [
    { type: 'Welcome Sequence', goal: 'Nurture new leads' },
    { type: 'Newsletter', goal: 'Stay top of mind' },
    { type: 'Promotional', goal: 'Drive bookings' },
    { type: 'Re-engagement', goal: 'Win back past clients' },
    { type: 'Educational', goal: 'Provide value' }
  ];

  const metrics = [
    { metric: 'Open Rate', good: '20-30%' },
    { metric: 'Click Rate', good: '2-5%' },
    { metric: 'Unsubscribe', good: '<0.5%' },
    { metric: 'Conversion', good: 'Varies' }
  ];

  const tips = [
    'Build list ethically',
    'Segment your audience',
    'Personalize content',
    'Mobile-friendly design',
    'Compelling subject lines',
    'Clear call to action',
    'Test send times',
    'Clean list regularly'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📬 Email Marketing</h1>
        <p className="text-gray-400 mb-8">Nurture leads and clients</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📧 Email Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.type}</span>
                <span className="text-gray-400">{t.goal}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📊 Metrics</h2>
            {metrics.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{m.metric}</span>
                <span className="text-gray-400">Good: {m.good}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Email Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}