'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SessionPrepPage() {
  const checklist = [
    { item: 'Location confirmed', when: '1 week before' },
    { item: 'Shot list ready', when: '3-5 days before' },
    { item: 'Mood board shared', when: '3-5 days before' },
    { item: 'Gear checked', when: 'Night before' },
    { item: 'Batteries charged', when: 'Night before' },
    { item: 'Cards formatted', when: 'Night before' },
    { item: 'Outfit confirmed', when: 'Day before' }
  ];

  const packList = [
    { category: 'Camera', items: 'Bodies, lenses, caps' },
    { category: 'Lighting', items: 'Flashes, modifiers, stands' },
    { category: 'Support', items: 'Tripod, monopod, clamps' },
    { category: 'Power', items: 'Batteries, charger, power bank' },
    { category: 'Storage', items: 'Memory cards, card reader' },
    { category: 'Tools', items: 'Cleaning kit, tape, clips' }
  ];

  const tips = [
    'Scout location beforehand',
    'Create backup plans',
    'Confirm all details with client',
    'Prepare playlist/music',
    'Bring snacks and water',
    'Have emergency kit ready',
    'Know parking situation',
    'Arrive early to set up'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📋 Session Prep</h1>
        <p className="text-gray-400 mb-8">Prepare for successful photo sessions</p>

        <h2 className="text-2xl font-bold mb-4">✅ Pre-Session Checklist</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {checklist.map((c, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-green-400">{c.item}</h3>
              <p className="text-sm text-gray-400">{c.when}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🎒 Pack List</h2>
            {packList.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{p.category}</span>
                <span className="text-gray-400">{p.items}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Prep Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}