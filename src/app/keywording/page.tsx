'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function KeywordingPage() {
  const categories = [
    { category: 'Who', example: 'Client name, people' },
    { category: 'What', example: 'Subject, event type' },
    { category: 'Where', example: 'Location, venue' },
    { category: 'When', example: 'Season, time of day' }
  ];

  const benefits = [
    { benefit: 'Quick searching', impact: 'Find any image fast' },
    { benefit: 'Smart collections', impact: 'Auto-organization' },
    { benefit: 'Stock submission', impact: 'Better discoverability' },
    { benefit: 'Portfolio curation', impact: 'Easy selection' }
  ];

  const tips = [
    'Keyword during import',
    'Use hierarchical keywords',
    'Be consistent',
    'Include synonyms',
    'Batch apply to similar',
    'Create keyword sets',
    'Review periodically',
    'Don\'t over-keyword'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏷️ Keywording</h1>
        <p className="text-gray-400 mb-8">Tag for easy finding</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📋 Categories</h2>
            {categories.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{c.category}</span>
                <span className="text-gray-400">{c.example}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-sky-400">✨ Benefits</h2>
            {benefits.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-sky-400">{b.benefit}</span>
                <span className="text-gray-400">{b.impact}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-sky-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Keywording Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}