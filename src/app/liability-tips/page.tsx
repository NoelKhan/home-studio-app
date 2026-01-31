'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LiabilityTipsPage() {
  const risks = [
    { risk: 'Property damage', example: 'Breaking client item' },
    { risk: 'Injury', example: 'Client trips at shoot' },
    { risk: 'Data loss', example: 'Corrupted files' },
    { risk: 'Missed deadline', example: 'Late delivery' },
    { risk: 'Privacy breach', example: 'Unauthorized sharing' }
  ];

  const protection = [
    { method: 'Contracts', why: 'Define terms' },
    { method: 'Insurance', why: 'Financial protection' },
    { method: 'LLC/Corp', why: 'Personal protection' },
    { method: 'Backups', why: 'Prevent data loss' },
    { method: 'Releases', why: 'Permission docs' }
  ];

  const tips = [
    'Always use contracts',
    'Get liability insurance',
    'Form legal entity',
    'Document everything',
    'Know your limits',
    'Communicate clearly',
    'Backup religiously',
    'Consult attorney'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚠️ Liability Tips</h1>
        <p className="text-gray-400 mb-8">Manage business risks</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">🚨 Common Risks</h2>
            {risks.map((r, i) => (
              <div key={i} className="mb-2">
                <span className="text-red-400">{r.risk}</span>
                <p className="text-xs text-gray-400">{r.example}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🛡️ Protection</h2>
            {protection.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{p.method}</span>
                <span className="text-gray-400">{p.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Liability Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}