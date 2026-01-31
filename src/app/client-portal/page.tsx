'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ClientPortalPage() {
  const features = [
    { feature: 'Gallery Proofing', use: 'Client image selection' },
    { feature: 'File Download', use: 'Secure delivery' },
    { feature: 'Contract Signing', use: 'Digital signatures' },
    { feature: 'Invoice/Payment', use: 'Online payments' },
    { feature: 'Scheduling', use: 'Book sessions' }
  ];

  const platforms = [
    { platform: 'Pixieset', best: 'Galleries + delivery' },
    { platform: 'Pic-Time', best: 'Galleries + store' },
    { platform: 'ShootProof', best: 'Sales focused' },
    { platform: 'CloudSpot', best: 'Simple delivery' },
    { platform: 'Pass', best: 'Modern galleries' }
  ];

  const tips = [
    'Choose based on workflow',
    'Test before committing',
    'Consider client experience',
    'Integration with other tools',
    'Pricing scales with usage',
    'Brand customization matters',
    'Mobile experience important',
    'Check download limits'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌐 Client Portal</h1>
        <p className="text-gray-400 mb-8">Professional client experience</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">✨ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{f.feature}</span>
                <span className="text-gray-400">{f.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🏢 Platforms</h2>
            {platforms.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{p.platform}</span>
                <span className="text-gray-400">{p.best}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Portal Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}