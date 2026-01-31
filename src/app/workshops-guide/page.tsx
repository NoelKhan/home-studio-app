'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WorkshopsGuidePage() {
  const types = [
    { type: 'Day workshops', format: '4-8 hours, local' },
    { type: 'Weekend intensives', format: '2-3 days, immersive' },
    { type: 'Photo tours', format: 'Travel + shoot' },
    { type: 'Retreats', format: 'Multi-day, destination' }
  ];

  const benefits = [
    { benefit: 'Hands-on learning', value: 'Immediate feedback' },
    { benefit: 'Networking', value: 'Meet others' },
    { benefit: 'Model access', value: 'Studio setups' },
    { benefit: 'Expert guidance', value: '1:1 attention' }
  ];

  const tips = [
    'Research instructor portfolio',
    'Small group sizes better',
    'Check what\'s included',
    'Read past attendee reviews',
    'Prepare questions in advance',
    'Bring backup gear',
    'Follow up after',
    'Apply learnings quickly'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏫 Workshops Guide</h1>
        <p className="text-gray-400 mb-8">In-person learning</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📋 Workshop Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{t.type}</span>
                <span className="text-gray-400">{t.format}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">✨ Benefits</h2>
            {benefits.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{b.benefit}</span>
                <span className="text-gray-400">{b.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Workshop Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}