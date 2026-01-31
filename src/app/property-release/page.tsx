'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PropertyReleasePage() {
  const whenNeeded = [
    { scenario: 'Recognizable Buildings', need: 'Commercial use' },
    { scenario: 'Private Property', need: 'Always' },
    { scenario: 'Trademarked Locations', need: 'Commercial use' },
    { scenario: 'Interior Shots', need: 'Often required' },
    { scenario: 'Public Places', need: 'Usually not needed' }
  ];

  const includes = [
    { item: 'Property Description', detail: 'Address, type' },
    { item: 'Owner Info', detail: 'Name, contact' },
    { item: 'Shoot Date', detail: 'When access granted' },
    { item: 'Usage Rights', detail: 'How images can be used' },
    { item: 'Duration', detail: 'How long rights last' }
  ];

  const tips = [
    'Get release before shooting',
    'Identify property owner',
    'Be specific about usage',
    'Include all intended uses',
    'Keep signed copies',
    'Consider insurance needs',
    'Respect property during shoot',
    'Thank owner afterward'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏠 Property Release</h1>
        <p className="text-gray-400 mb-8">Authorization for location photography</p>

        <h2 className="text-2xl font-bold mb-4">❓ When Needed</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {whenNeeded.map((w, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{w.scenario}</h3>
              <p className="text-sm text-gray-400">{w.need}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📋 Release Includes</h2>
            {includes.map((i, idx) => (
              <div key={idx} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{i.item}</span>
                <span className="text-gray-400">{i.detail}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Property Release Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}