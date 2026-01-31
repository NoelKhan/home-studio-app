'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PortfolioCurationPage() {
  const selectionCriteria = [
    { criteria: 'Technical Excellence', weight: 'Essential baseline' },
    { criteria: 'Emotional Impact', weight: 'Creates connection' },
    { criteria: 'Uniqueness', weight: 'Stands out' },
    { criteria: 'Cohesion', weight: 'Fits overall style' },
    { criteria: 'Target Appeal', weight: 'Attracts ideal clients' }
  ];

  const portfolioTypes = [
    { type: 'Website Hero', count: '10-20 best', purpose: 'First impression' },
    { type: 'Full Portfolio', count: '30-50', purpose: 'Complete range' },
    { type: 'Social/Instagram', count: 'Ongoing', purpose: 'Regular updates' },
    { type: 'Print Book', count: '20-40', purpose: 'In-person meetings' },
    { type: 'Genre-Specific', count: '10-15 each', purpose: 'Targeted pitches' }
  ];

  const tips = [
    'Quality over quantity always',
    'Lead with your absolute best',
    'Show range within your style',
    'Update regularly (quarterly)',
    'Get outside feedback',
    'Match portfolio to target market',
    'Remove anything you wouldn\'t want to repeat',
    'Every image should be a "hire me" image'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🖼️ Portfolio Curation</h1>
        <p className="text-gray-400 mb-8">Select and present your best work</p>

        <h2 className="text-2xl font-bold mb-4">⭐ Selection Criteria</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {selectionCriteria.map((c, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{c.criteria}</h3>
              <p className="text-sm text-gray-400">{c.weight}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📁 Portfolio Types</h2>
            {portfolioTypes.map((p, i) => (
              <div key={i} className="mb-2">
                <div className="flex justify-between">
                  <span className="text-purple-400 font-semibold">{p.type}</span>
                  <span className="text-cyan-400 text-xs">{p.count}</span>
                </div>
                <p className="text-xs text-gray-400">{p.purpose}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Curation Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}