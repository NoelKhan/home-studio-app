'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CloudBackupPage() {
  const services = [
    { service: 'Backblaze B2', cost: '$0.005/GB/mo', feature: 'Cheap, reliable' },
    { service: 'Amazon S3', cost: 'Variable', feature: 'Enterprise grade' },
    { service: 'Google Drive', cost: '$9.99/2TB', feature: 'Integrated' },
    { service: 'Dropbox', cost: '$11.99/2TB', feature: 'Easy sync' },
    { service: 'iCloud', cost: '$9.99/2TB', feature: 'Apple ecosystem' }
  ];

  const considerations = [
    { factor: 'Upload Speed', note: 'Initial backup takes time' },
    { factor: 'Download Cost', note: 'Some charge for retrieval' },
    { factor: 'Security', note: 'Encryption at rest/transit' },
    { factor: 'Redundancy', note: 'Multiple data centers' },
    { factor: 'Versioning', note: 'Keep file history' }
  ];

  const tips = [
    'Start backup early (large uploads)',
    'Use incremental backups',
    'Encrypt sensitive files',
    'Monitor upload progress',
    'Verify cloud copies',
    'Consider bandwidth costs',
    'Use dedicated backup software',
    'Don\'t rely on cloud alone'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">☁️ Cloud Backup</h1>
        <p className="text-gray-400 mb-8">Offsite storage solutions</p>

        <h2 className="text-2xl font-bold mb-4">🌐 Cloud Services</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {services.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-cyan-400">{s.service}</h3>
              <p className="text-sm text-green-400">{s.cost}</p>
              <p className="text-xs text-gray-400">{s.feature}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🤔 Considerations</h2>
            {considerations.map((c, i) => (
              <div key={i} className="mb-2">
                <span className="text-cyan-400 font-semibold">{c.factor}</span>
                <p className="text-xs text-gray-400">{c.note}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Cloud Backup Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}