'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FirmwareUpdatesPage() {
  const benefits = [
    { benefit: 'Bug fixes', importance: 'Stability' },
    { benefit: 'New features', importance: 'Capabilities' },
    { benefit: 'Performance', importance: 'Speed/AF' },
    { benefit: 'Compatibility', importance: 'New lenses' }
  ];

  const steps = [
    { step: '1. Check current version', where: 'Camera menu' },
    { step: '2. Visit manufacturer site', where: 'Support section' },
    { step: '3. Download firmware', where: 'Match model' },
    { step: '4. Copy to card', where: 'Formatted card' },
    { step: '5. Update in camera', where: 'Menu option' }
  ];

  const tips = [
    'Full battery essential',
    'Fresh formatted card',
    'Don\'t interrupt update',
    'Read release notes',
    'Backup settings first',
    'Check lens firmware too',
    'Wait for stable releases',
    'Keep downloaded file'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📲 Firmware Updates</h1>
        <p className="text-gray-400 mb-8">Keep your camera current</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">✨ Benefits</h2>
            {benefits.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{b.benefit}</span>
                <span className="text-gray-400">{b.importance}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📋 Update Steps</h2>
            {steps.map((s, i) => (
              <div key={i} className="mb-2 text-sm">
                <span className="text-purple-400">{s.step}</span>
                <p className="text-xs text-gray-400">{s.where}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Firmware Update Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}