'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function GalleryExhibitionsPage() {
  const types = [
    { type: 'Solo show', description: 'Single artist feature' },
    { type: 'Group show', description: 'Multiple artists, theme' },
    { type: 'Pop-up', description: 'Temporary, event' },
    { type: 'Online gallery', description: 'Virtual exhibitions' },
    { type: 'Art fair', description: 'Commercial, sales focus' }
  ];

  const preparation = [
    { task: 'Curating selection', consider: 'Theme, cohesion' },
    { task: 'Print production', consider: 'Quality, sizing' },
    { task: 'Framing', consider: 'Presentation, protection' },
    { task: 'Pricing', consider: 'Market, edition size' },
    { task: 'Promotion', consider: 'Marketing, invites' }
  ];

  const tips = [
    'Start with group shows',
    'Build relationships',
    'Professional presentation',
    'Cohesive body of work',
    'Clear artist statement',
    'Quality prints',
    'Network consistently',
    'Document everything'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🖼️ Gallery Exhibitions</h1>
        <p className="text-gray-400 mb-8">Showing your work</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">🏛️ Exhibition Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{t.type}</span>
                <span className="text-gray-500">{t.description}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📋 Preparation</h2>
            {preparation.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{p.task}</span>
                <span className="text-gray-500">{p.consider}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Gallery Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-rose-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}