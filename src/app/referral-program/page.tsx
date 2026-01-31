'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ReferralProgramPage() {
  const incentives = [
    { incentive: 'Print Credit', amount: '$25-100' },
    { incentive: 'Session Discount', amount: '10-20%' },
    { incentive: 'Free Mini Session', amount: 'Value varies' },
    { incentive: 'Gift Card', amount: '$25-50' },
    { incentive: 'Double-Sided', amount: 'Both get reward' }
  ];

  const tracking = [
    { method: 'Referral Code', how: 'Unique per client' },
    { method: 'Direct Ask', how: 'How did you hear?' },
    { method: 'CRM Tracking', how: 'Lead source field' },
    { method: 'Cards', how: 'Physical referral cards' }
  ];

  const tips = [
    'Make rewards valuable',
    'Easy to understand',
    'Track religiously',
    'Thank referrers promptly',
    'Mention in thank you cards',
    'Create referral cards',
    'Both parties benefit',
    'Communicate program clearly'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🤝 Referral Program</h1>
        <p className="text-gray-400 mb-8">Grow through word of mouth</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🎁 Incentives</h2>
            {incentives.map((i, idx) => (
              <div key={idx} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{i.incentive}</span>
                <span className="text-gray-400">{i.amount}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📊 Tracking</h2>
            {tracking.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.method}</span>
                <span className="text-gray-400">{t.how}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Referral Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}