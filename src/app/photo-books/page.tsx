'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoBooksPage() {
  const books = [
    { title: 'Understanding Exposure', author: 'Bryan Peterson' },
    { title: 'Light: Science & Magic', author: 'Hunter, Biver, Fuqua' },
    { title: 'The Photographer\'s Eye', author: 'Michael Freeman' },
    { title: 'Picture Perfect Posing', author: 'Roberto Valenzuela' },
    { title: 'On Photography', author: 'Susan Sontag' },
    { title: 'Studio Anywhere', author: 'Nick Fancher' }
  ];

  const categories = [
    { category: 'Technical', focus: 'Camera settings, exposure' },
    { category: 'Lighting', focus: 'Natural, studio light' },
    { category: 'Composition', focus: 'Framing, design' },
    { category: 'Business', focus: 'Marketing, pricing' },
    { category: 'Inspiration', focus: 'Art, philosophy' }
  ];

  const tips = [
    'Start with fundamentals',
    'Take notes',
    'Practice concepts',
    'Revisit periodically',
    'Build a library',
    'Mix technical + creative',
    'Join book clubs',
    'Study the images'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📕 Photo Books</h1>
        <p className="text-gray-400 mb-8">Essential reading list</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📚 Recommended Books</h2>
            {books.map((b, i) => (
              <div key={i} className="mb-2">
                <span className="text-amber-400">{b.title}</span>
                <p className="text-xs text-gray-400">by {b.author}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📂 Categories</h2>
            {categories.map((c, i) => (
              <div key={i} className="mb-2">
                <span className="text-blue-400">{c.category}</span>
                <p className="text-xs text-gray-400">{c.focus}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Reading Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}