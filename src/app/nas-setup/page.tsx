'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function NASSetupPage() {
  const brands = [
    { brand: 'Synology', models: 'DS220+, DS920+', feature: 'User friendly' },
    { brand: 'QNAP', models: 'TS-x53D series', feature: 'Feature rich' },
    { brand: 'Asustor', models: 'AS series', feature: 'Good value' },
    { brand: 'TerraMaster', models: 'F series', feature: 'Budget option' }
  ];

  const uses = [
    { use: 'Central Storage', benefit: 'Access from any device' },
    { use: 'Automatic Backup', benefit: 'Set and forget' },
    { use: 'Media Server', benefit: 'Stream photos/videos' },
    { use: 'Remote Access', benefit: 'Access anywhere' },
    { use: 'RAID Protection', benefit: 'Drive failure protection' }
  ];

  const tips = [
    'Use NAS-rated drives (WD Red, Seagate IronWolf)',
    'Start with 2-bay minimum',
    'Configure RAID 1 for redundancy',
    'Set up automatic backups',
    'Enable remote access securely',
    'Monitor drive health',
    'Keep firmware updated',
    'Still backup offsite'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🖥️ NAS Setup</h1>
        <p className="text-gray-400 mb-8">Network attached storage guide</p>

        <h2 className="text-2xl font-bold mb-4">📦 NAS Brands</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {brands.map((b, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{b.brand}</h3>
              <p className="text-sm text-cyan-400">{b.models}</p>
              <p className="text-xs text-gray-400">{b.feature}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📋 NAS Uses</h2>
            {uses.map((u, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{u.use}</span>
                <span className="text-gray-400">{u.benefit}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 NAS Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}