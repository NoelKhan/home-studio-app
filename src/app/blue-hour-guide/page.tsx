'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BlueHourGuidePage() {
  const timing = [
    { period: 'Morning', when: '20-40 min before sunrise' },
    { period: 'Evening', when: '20-40 min after sunset' },
    { period: 'Peak', when: 'Middle of window' },
    { period: 'Duration', when: '~20-30 minutes' }
  ];

  const ideal = [
    { subject: 'City skylines', why: 'Lights balance sky' },
    { subject: 'Architecture', why: 'Cool, mysterious mood' },
    { subject: 'Waterscapes', why: 'Calm water, reflections' },
    { subject: 'Twilight portraits', why: 'Unique atmosphere' }
  ];

  const tips = [
    'Use tripod always',
    'Low ISO for quality',
    'Long exposures work well',
    'City lights help balance',
    'White balance: tungsten or shade',
    'Bracket exposures',
    'Arrive during golden hour',
    'Plan composition early'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌆 Blue Hour Guide</h1>
        <p className="text-gray-400 mb-8">Twilight magic</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">⏰ Timing</h2>
            {timing.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.period}</span>
                <span className="text-gray-400">{t.when}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">📸 Best Subjects</h2>
            {ideal.map((i, idx) => (
              <div key={idx} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{i.subject}</span>
                <span className="text-gray-400">{i.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Blue Hour Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}