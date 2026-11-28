'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LeadingLinesPage() {
  const types = [
    { type: 'Straight lines', example: 'Roads, fences' },
    { type: 'Curved lines', example: 'Rivers, paths' },
    { type: 'Diagonal lines', example: 'Stairs, shadows' },
    { type: 'Converging lines', example: 'Rails, buildings' },
    { type: 'Implied lines', example: 'Gaze, gesture' }
  ];

  const sources = [
    { source: 'Architecture', elements: 'Rails, corridors' },
    { source: 'Nature', elements: 'Rivers, branches' },
    { source: 'Urban', elements: 'Roads, sidewalks' },
    { source: 'Interior', elements: 'Hallways, tiles' }
  ];

  const tips = [
    'Point toward subject',
    'Start from corners',
    'Multiple lines add depth',
    'S-curves are dynamic',
    'Watch line endpoints',
    'Can imply movement',
    'Lead eye through frame',
    'Avoid leading out'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">➡️ Leading Lines</h1>
        <p className="text-gray-400 mb-8">Guide the viewer&apos;s eye</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📐 Line Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.type}</span>
                <span className="text-gray-400">{t.example}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🔍 Find Lines In</h2>
            {sources.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{s.source}</span>
                <span className="text-gray-400">{s.elements}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-green-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Leading Lines Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}