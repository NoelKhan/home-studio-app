'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function EngagementSessionPage() {
  const mustHave = [
    { shot: 'Ring detail', composition: 'Close-up, hands' },
    { shot: 'Full body', composition: 'Environmental' },
    { shot: 'Candid laugh', composition: 'Natural moment' },
    { shot: 'Romantic close', composition: 'Foreheads touching' }
  ];

  const locations = [
    { type: 'Meaningful place', idea: 'Where they met' },
    { type: 'Downtown urban', idea: 'City vibes' },
    { type: 'Nature trail', idea: 'Outdoor romantic' },
    { type: 'Home', idea: 'Cozy, authentic' }
  ];

  const tips = [
    'Pre-session call',
    'Coordinate outfits',
    'Golden hour timing',
    'Include their hobbies',
    'Variety of poses',
    'Ring shots essential',
    'Get them comfortable',
    'Save The Date focus'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💑 Engagement Sessions</h1>
        <p className="text-gray-400 mb-8">Capture their love story</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">📸 Must-Have Shots</h2>
            {mustHave.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{s.shot}</span>
                <span className="text-gray-400">{s.composition}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📍 Location Ideas</h2>
            {locations.map((l, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{l.type}</span>
                <span className="text-gray-400">{l.idea}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Session Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}