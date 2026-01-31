'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WatermarkTipsPage() {
  const types = [
    { type: 'Visible', pros: 'Clear protection', cons: 'Can distract' },
    { type: 'Subtle', pros: 'Less intrusive', cons: 'Less protection' },
    { type: 'Invisible', pros: 'No visual impact', cons: 'Hard to prove' },
    { type: 'Metadata', pros: 'Hidden info', cons: 'Can be stripped' }
  ];

  const placement = [
    { position: 'Corner', visibility: 'Low', protection: 'Low' },
    { position: 'Edge', visibility: 'Medium', protection: 'Medium' },
    { position: 'Center', visibility: 'High', protection: 'High' },
    { position: 'Diagonal', visibility: 'High', protection: 'High' }
  ];

  const tips = [
    'Balance visibility vs aesthetics',
    'Use for web only',
    'Remove for clients',
    'Include © and name',
    'Keep consistent style',
    'Save without watermark too',
    'Use batch processing',
    'Consider semi-transparent'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💧 Watermark Tips</h1>
        <p className="text-gray-400 mb-8">Protect online images</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📋 Watermark Types</h2>
            {types.map((t, i) => (
              <div key={i} className="mb-2">
                <span className="text-cyan-400">{t.type}</span>
                <p className="text-xs text-gray-400">✓ {t.pros} | ✗ {t.cons}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📍 Placement</h2>
            {placement.map((p, i) => (
              <div key={i} className="mb-2">
                <span className="text-blue-400">{p.position}</span>
                <p className="text-xs text-gray-400">Visibility: {p.visibility} | Protection: {p.protection}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Watermark Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}