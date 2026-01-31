'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoTheoryPage() {
  const concepts = [
    { concept: 'Decisive moment', theorist: 'Cartier-Bresson' },
    { concept: 'Punctum/Studium', theorist: 'Roland Barthes' },
    { concept: 'Index/Icon', theorist: 'C.S. Peirce' },
    { concept: 'Ways of Seeing', theorist: 'John Berger' },
    { concept: 'Zone System', theorist: 'Ansel Adams' }
  ];

  const books = [
    { book: 'Camera Lucida', author: 'Roland Barthes' },
    { book: 'On Photography', author: 'Susan Sontag' },
    { book: 'The Negative', author: 'Ansel Adams' },
    { book: 'Understanding a Photograph', author: 'John Berger' },
    { book: 'Regarding the Pain of Others', author: 'Susan Sontag' }
  ];

  const tips = [
    'Theory deepens practice',
    'Question assumptions',
    'Understand meaning',
    'Context matters',
    'Ethics of looking',
    'Power of images',
    'Truth in photography',
    'Intent vs interpretation'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📚 Photo Theory</h1>
        <p className="text-gray-400 mb-8">Understanding photography deeply</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">💭 Key Concepts</h2>
            {concepts.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{c.concept}</span>
                <span className="text-gray-500">{c.theorist}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📖 Essential Reading</h2>
            {books.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{b.book}</span>
                <span className="text-gray-500">{b.author}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Theoretical Thinking</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}