'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BlueHourPage() {
  const characteristics = [
    { char: 'Color temp', value: '~10000K+, blue tones' },
    { char: 'Time', value: '20-40min before/after sun' },
    { char: 'Light level', value: 'Twilight, low but usable' },
    { char: 'Ambient balance', value: 'City lights match sky' },
    { char: 'Quality', value: 'Even, soft, blue' }
  ];

  const subjects = [
    { subject: 'Cityscapes', why: 'Sky/light balance perfect' },
    { subject: 'Architecture', why: 'Building lights pop' },
    { subject: 'Seascapes', why: 'Calm water, blue tones' },
    { subject: 'Night transitions', why: 'Twilight atmosphere' },
    { subject: 'Reflections', why: 'Smooth water, color' }
  ];

  const tips = [
    'Know exact timing',
    'Tripod essential',
    'Bracket exposures',
    'City lights + sky',
    'Long exposures smooth water',
    'Pre-scout locations',
    'Quick - limited time',
    'Both morning and evening'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💙 Blue Hour</h1>
        <p className="text-gray-400 mb-8">Twilight magic</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">✨ Characteristics</h2>
            {characteristics.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{c.char}</span>
                <span className="text-gray-500">{c.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">📷 Best Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{s.subject}</span>
                <span className="text-gray-500">{s.why}</span>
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