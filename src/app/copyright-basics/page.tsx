'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CopyrightBasicsPage() {
  const keyPoints = [
    { point: 'Automatic Protection', desc: 'Copyright exists the moment you create' },
    { point: 'Registration Benefits', desc: 'Enables legal action, statutory damages' },
    { point: 'Duration', desc: 'Life of creator + 70 years' },
    { point: 'Transfer', desc: 'Must be in writing to be valid' }
  ];

  const rights = [
    { right: 'Reproduce', desc: 'Make copies of your work' },
    { right: 'Distribute', desc: 'Sell or give away copies' },
    { right: 'Display', desc: 'Show publicly' },
    { right: 'Derivative Works', desc: 'Create based on original' },
    { right: 'License', desc: 'Grant others permission' }
  ];

  const tips = [
    'Always include © notice on images',
    'Register important work with copyright office',
    'Document creation dates',
    'Use contracts for all paid work',
    'Understand work-for-hire rules',
    'Keep RAW files as proof of ownership'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">©️ Copyright Basics</h1>
        <p className="text-gray-400 mb-8">Understand your rights as a photographer</p>

        <h2 className="text-2xl font-bold mb-4">📋 Key Points</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {keyPoints.map((k, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{k.point}</h3>
              <p className="text-sm text-gray-400">{k.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚖️ Your Rights</h2>
            {rights.map((r, i) => (
              <div key={i} className="mb-3">
                <span className="text-cyan-400 font-semibold">{r.right}</span>
                <p className="text-sm text-gray-400">{r.desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Protection Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}