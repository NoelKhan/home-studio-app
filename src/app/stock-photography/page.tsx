'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function StockPhotographyPage() {
  const platforms = [
    { platform: 'Shutterstock', payout: 'Contributor program' },
    { platform: 'Adobe Stock', payout: '33% commission' },
    { platform: 'Getty Images', payout: '15-45%' },
    { platform: 'iStock', payout: '15-45%' }
  ];

  const tips = [
    'Research what sells',
    'Technical quality essential',
    'Keyword properly',
    'Model releases required',
    'Shoot versatile content',
    'Think commercial needs',
    'Upload consistently',
    'Diversify platforms'
  ];

  const subjects = [
    { subject: 'Business', demand: 'Always high' },
    { subject: 'Lifestyle', demand: 'Diverse needs' },
    { subject: 'Nature', demand: 'Saturated but sells' },
    { subject: 'Food', demand: 'Commercial demand' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📷 Stock Photography</h1>
        <p className="text-gray-400 mb-8">Passive income from photos</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">🌐 Platforms</h2>
            {platforms.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{p.platform}</span>
                <span className="text-gray-400">{p.payout}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-lime-400">🔥 Hot Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-lime-400">{s.subject}</span>
                <span className="text-gray-400">{s.demand}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-900/50 to-lime-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Stock Photography Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-emerald-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}