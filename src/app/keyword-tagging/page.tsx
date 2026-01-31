'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function KeywordTaggingPage() {
  const categories = [
    { category: 'Subject', examples: 'portrait, landscape, product' },
    { category: 'Concept', examples: 'happiness, minimal, luxury' },
    { category: 'Style', examples: 'dramatic, bright, moody' },
    { category: 'Color', examples: 'blue, warm, pastel' },
    { category: 'Technical', examples: 'long exposure, macro, aerial' }
  ];

  const hierarchy = [
    { level: 'Broad', example: 'Nature' },
    { level: 'Medium', example: 'Nature > Landscape' },
    { level: 'Specific', example: 'Nature > Landscape > Mountain' },
    { level: 'Detail', example: 'Nature > Landscape > Mountain > Sunset' }
  ];

  const tips = [
    'Use controlled vocabulary',
    'Be consistent with synonyms',
    'Include people count if relevant',
    'Tag location and season',
    'Use hierarchical keywords',
    'Tag during import when possible',
    'Create keyword sets for shoots',
    'Review stock site guidelines'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏷️ Keyword Tagging</h1>
        <p className="text-gray-400 mb-8">Organize and find images with metadata</p>

        <h2 className="text-2xl font-bold mb-4">📂 Keyword Categories</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {categories.map((c, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{c.category}</h3>
              <p className="text-sm text-gray-400">{c.examples}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🔗 Keyword Hierarchy</h2>
            {hierarchy.map((h, i) => (
              <div key={i} className="mb-2">
                <span className="text-blue-400 font-semibold">{h.level}</span>
                <p className="text-xs text-gray-400">{h.example}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Tagging Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}