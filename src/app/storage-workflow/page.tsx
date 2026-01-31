'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function StorageWorkflowPage() {
  const steps = [
    { step: 'Import', action: 'Card to working drive' },
    { step: 'Verify', action: 'Check all files copied' },
    { step: 'Backup', action: 'Copy to second location' },
    { step: 'Format card', action: 'Only after backup!' }
  ];

  const structure = [
    { folder: 'YYYY/MM/DD', type: 'Date-based' },
    { folder: 'Project/Client', type: 'Job-based' },
    { folder: 'Genre/Subject', type: 'Category-based' },
    { folder: 'Event/Location', type: 'Event-based' }
  ];

  const tips = [
    '3-2-1 backup rule',
    'Verify before format',
    'Consistent naming',
    'Don\'t edit originals',
    'Import to fast SSD',
    'Archive to HDD/cloud',
    'Automate where possible',
    'Regular backup checks'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📁 Storage Workflow</h1>
        <p className="text-gray-400 mb-8">Organize efficiently</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📋 Import Steps</h2>
            {steps.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{i+1}. {s.step}</span>
                <span className="text-gray-400">{s.action}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">📂 Folder Structures</h2>
            {structure.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{s.folder}</span>
                <span className="text-gray-400">{s.type}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Workflow Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}