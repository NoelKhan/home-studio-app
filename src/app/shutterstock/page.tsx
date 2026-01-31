'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ShutterstockPage() {
  const earnings = [
    { level: 'Level 1', rate: '15%', downloads: '0-100' },
    { level: 'Level 2', rate: '20%', downloads: '100-250' },
    { level: 'Level 3', rate: '25%', downloads: '250-500' },
    { level: 'Level 6', rate: '40%', downloads: '25000+' }
  ];

  const submit = [
    { step: 'Create account', note: 'Free signup' },
    { step: 'Upload photos', note: 'Batch upload OK' },
    { step: 'Add metadata', note: 'Keywords critical' },
    { step: 'Submit for review', note: '24-48 hours' }
  ];

  const tips = [
    'Volume is key here',
    'Keywords drive discovery',
    'Upload consistently',
    'Research trending topics',
    'Technical quality essential',
    'Diverse subjects win',
    'Track best performers',
    'Think commercial use'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📸 Shutterstock</h1>
        <p className="text-gray-400 mb-8">High-volume stock</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">💰 Earnings Levels</h2>
            {earnings.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{e.level}</span>
                <span className="text-gray-400">{e.rate}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📤 How to Submit</h2>
            {submit.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{i+1}. {s.step}</span>
                <span className="text-gray-400">{s.note}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Shutterstock Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}