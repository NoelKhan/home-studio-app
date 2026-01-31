'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WatermarkGuidePage() {
  const types = [
    { type: 'Logo', pros: 'Brand recognition', cons: 'Can be distracting' },
    { type: 'Text', pros: 'Simple, clear', cons: 'Less professional' },
    { type: 'Signature', pros: 'Personal touch', cons: 'Hard to read small' },
    { type: 'Pattern', pros: 'Hard to remove', cons: 'Very intrusive' }
  ];

  const placement = [
    { position: 'Corner', visibility: 'Low', protection: 'Easy to crop' },
    { position: 'Center', visibility: 'High', protection: 'Good' },
    { position: 'Edge', visibility: 'Medium', protection: 'Moderate' },
    { position: 'Repeating', visibility: 'High', protection: 'Best' }
  ];

  const tips = [
    'Keep watermark subtle for portfolio',
    'Use stronger marks for web previews',
    'Consider no watermark for high-end',
    'Match opacity to image brightness',
    'Save without watermark for prints',
    'Batch apply for efficiency',
    'Create multiple opacity versions',
    'Test on various images'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💧 Watermark Guide</h1>
        <p className="text-gray-400 mb-8">Protect and brand your images</p>

        <h2 className="text-2xl font-bold mb-4">🏷️ Watermark Types</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {types.map((t, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-cyan-400">{t.type}</h3>
              <p className="text-sm text-green-400">+ {t.pros}</p>
              <p className="text-xs text-red-400">- {t.cons}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📍 Placement Options</h2>
            {placement.map((p, i) => (
              <div key={i} className="mb-2">
                <span className="text-cyan-400 font-semibold">{p.position}</span>
                <p className="text-xs text-gray-400">Visible: {p.visibility} | Protection: {p.protection}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Watermark Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}