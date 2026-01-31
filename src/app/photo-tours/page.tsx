'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoToursPage() {
  const types = [
    { type: 'Workshop tours', focus: 'Learning + shooting' },
    { type: 'Photo safaris', focus: 'Wildlife' },
    { type: 'Cultural tours', focus: 'People + places' },
    { type: 'Adventure tours', focus: 'Extreme locations' }
  ];

  const benefits = [
    { benefit: 'Expert guides', value: 'Local knowledge' },
    { benefit: 'Best locations', value: 'Insider access' },
    { benefit: 'Group learning', value: 'Peer feedback' },
    { benefit: 'Logistics handled', value: 'Focus on photos' }
  ];

  const tips = [
    'Research tour leaders',
    'Check group sizes',
    'Read reviews carefully',
    'Understand included costs',
    'Know fitness requirements',
    'Ask about photo time',
    'Check cancellation policy',
    'Bring your best gear'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌍 Photo Tours</h1>
        <p className="text-gray-400 mb-8">Guided photography trips</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">📷 Tour Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{t.type}</span>
                <span className="text-gray-400">{t.focus}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">✨ Benefits</h2>
            {benefits.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{b.benefit}</span>
                <span className="text-gray-400">{b.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Tour Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-rose-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}