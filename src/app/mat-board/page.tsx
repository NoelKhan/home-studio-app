'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MatBoardPage() {
  const types = [
    { type: 'Standard', quality: 'Basic', archival: 'No' },
    { type: 'Acid-Free', quality: 'Good', archival: 'Partial' },
    { type: 'Conservation', quality: 'Better', archival: 'Yes' },
    { type: 'Museum', quality: 'Best', archival: '100%' }
  ];

  const colors = [
    { color: 'White', use: 'Most common, clean' },
    { color: 'Off-White/Cream', use: 'Warm, traditional' },
    { color: 'Black', use: 'Dramatic, modern' },
    { color: 'Gray', use: 'Contemporary' }
  ];

  const borders = [
    { size: '1.5-2"', use: 'Small prints (5x7)' },
    { size: '2-3"', use: 'Medium prints (8x10)' },
    { size: '3-4"', use: 'Large prints (11x14+)' },
    { size: 'Weighted', use: 'More on bottom' }
  ];

  const tips = [
    'Always use acid-free minimum',
    'Museum board for valuable art',
    'White mat is classic choice',
    'Double mat adds depth',
    'Bevel reveals mat quality',
    'Border creates breathing room',
    'Match frame width to mat',
    'Consider image colors'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📐 Mat Board</h1>
        <p className="text-gray-400 mb-8">Matting for framed prints</p>

        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📋 Types</h2>
            {types.map((t, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-purple-400">{t.type}</span>
                <p className="text-xs text-gray-400">Archival: {t.archival}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🎨 Colors</h2>
            {colors.map((c, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-cyan-400">{c.color}</span>
                <p className="text-xs text-gray-400">{c.use}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📏 Borders</h2>
            {borders.map((b, i) => (
              <div key={i} className="text-sm mb-2">
                <span className="text-green-400">{b.size}</span>
                <p className="text-xs text-gray-400">{b.use}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Matting Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}