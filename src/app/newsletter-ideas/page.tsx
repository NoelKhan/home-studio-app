'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function NewsletterIdeasPage() {
  const content = [
    { idea: 'Recent Sessions', purpose: 'Show work' },
    { idea: 'Tips/Advice', purpose: 'Provide value' },
    { idea: 'Behind Scenes', purpose: 'Connection' },
    { idea: 'Mini Session Dates', purpose: 'Drive bookings' },
    { idea: 'Client Spotlights', purpose: 'Social proof' },
    { idea: 'Personal Updates', purpose: 'Authenticity' }
  ];

  const schedule = [
    { frequency: 'Weekly', workload: 'High', engagement: 'High' },
    { frequency: 'Bi-weekly', workload: 'Medium', engagement: 'Good' },
    { frequency: 'Monthly', workload: 'Low', engagement: 'Lower' },
    { frequency: 'Seasonal', workload: 'Very Low', engagement: 'Variable' }
  ];

  const tips = [
    'Consistency matters most',
    'Mix content types',
    'Include personal touches',
    'Always have a CTA',
    'Keep it scannable',
    'Include images',
    'Batch create content',
    'Repurpose blog content'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📰 Newsletter Ideas</h1>
        <p className="text-gray-400 mb-8">Email content planning</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">💡 Content Ideas</h2>
            {content.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{c.idea}</span>
                <span className="text-gray-400">{c.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📅 Schedule Options</h2>
            {schedule.map((s, i) => (
              <div key={i} className="mb-2">
                <span className="text-cyan-400">{s.frequency}</span>
                <p className="text-xs text-gray-400">Workload: {s.workload} | Engagement: {s.engagement}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Newsletter Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}