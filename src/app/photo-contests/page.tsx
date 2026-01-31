'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoContestsPage() {
  const major = [
    { contest: 'World Press Photo', type: 'Photojournalism' },
    { contest: 'Sony World Photography', type: 'Multiple categories' },
    { contest: 'HIPA', type: 'Cash prizes' },
    { contest: 'Travel Photographer of Year', type: 'Travel' }
  ];

  const benefits = [
    { benefit: 'Portfolio exposure', value: 'High' },
    { benefit: 'Prize money', value: 'Variable' },
    { benefit: 'Publication', value: 'Media coverage' },
    { benefit: 'Industry recognition', value: 'Career boost' }
  ];

  const tips = [
    'Read rules carefully',
    'Match theme precisely',
    'Submit your best work',
    'Enter multiple contests',
    'Watch entry fees',
    'Keep image rights',
    'Track deadlines',
    'Build on any wins'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏆 Photo Contests</h1>
        <p className="text-gray-400 mb-8">Compete and win</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">🌟 Major Contests</h2>
            {major.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{m.contest}</span>
                <span className="text-gray-400">{m.type}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">✨ Benefits</h2>
            {benefits.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{b.benefit}</span>
                <span className="text-gray-400">{b.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Contest Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}