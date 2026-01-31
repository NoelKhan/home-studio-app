'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FamousPhotographersPage() {
  const masters = [
    { name: 'Ansel Adams', genre: 'Landscape' },
    { name: 'Henri Cartier-Bresson', genre: 'Street' },
    { name: 'Annie Leibovitz', genre: 'Portrait' },
    { name: 'Steve McCurry', genre: 'Documentary' },
    { name: 'Richard Avedon', genre: 'Fashion' },
    { name: 'Sebastião Salgado', genre: 'Documentary' }
  ];

  const women = [
    { name: 'Vivian Maier', genre: 'Street' },
    { name: 'Dorothea Lange', genre: 'Documentary' },
    { name: 'Cindy Sherman', genre: 'Conceptual' },
    { name: 'Mary Ellen Mark', genre: 'Documentary' }
  ];

  const tips = [
    'Study their techniques',
    'Read their books',
    'Watch documentaries',
    'Visit exhibitions',
    'Analyze compositions',
    'Understand their vision',
    'Learn their stories',
    'Apply to your work'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📸 Famous Photographers</h1>
        <p className="text-gray-400 mb-8">Learn from the masters</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🏆 Masters</h2>
            {masters.map((m, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{m.name}</span>
                <span className="text-gray-400">{m.genre}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">👩‍🎨 Women Pioneers</h2>
            {women.map((w, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{w.name}</span>
                <span className="text-gray-400">{w.genre}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Learning Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}