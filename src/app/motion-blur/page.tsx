'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MotionBlurPage() {
  const techniques = [
    { technique: 'Panning', effect: 'Sharp subject, blurred background' },
    { technique: 'Subject blur', effect: 'Motion emphasis' },
    { technique: 'Zoom blur', effect: 'Radial motion effect' },
    { technique: 'Intentional camera movement', effect: 'Abstract art' }
  ];

  const settings = [
    { subject: 'Walking', shutter: '1/15-1/30 sec' },
    { subject: 'Running', shutter: '1/30-1/60 sec' },
    { subject: 'Cycling', shutter: '1/60-1/125 sec' },
    { subject: 'Cars', shutter: '1/30-1/60 sec' }
  ];

  const tips = [
    'Practice panning motion',
    'Match subject speed',
    'Use ND filter if too bright',
    'Continuous focus helps',
    'Burst mode useful',
    'Keep horizon level',
    'Follow through motion',
    'Experiment with speeds'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💨 Motion Blur</h1>
        <p className="text-gray-400 mb-8">Creative movement effects</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">🎯 Techniques</h2>
            {techniques.map((t, i) => (
              <div key={i} className="mb-2">
                <span className="text-orange-400">{t.technique}</span>
                <p className="text-xs text-gray-400">{t.effect}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📷 Panning Speeds</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{s.subject}</span>
                <span className="text-gray-400">{s.shutter}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Motion Blur Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}