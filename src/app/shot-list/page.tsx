'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ShotListPage() {
  const columns = [
    { column: 'Shot #', desc: 'Sequential numbering' },
    { column: 'Description', desc: 'What the shot shows' },
    { column: 'Setup/Location', desc: 'Where and how' },
    { column: 'Equipment', desc: 'Lens, lighting needed' },
    { column: 'Priority', desc: 'Must-have vs nice-to-have' },
    { column: 'Status', desc: 'Pending, captured, approved' }
  ];

  const shotTypes = [
    { type: 'Hero Shot', desc: 'Main feature image' },
    { type: 'Detail', desc: 'Close-up of specific features' },
    { type: 'Lifestyle', desc: 'Product in use/context' },
    { type: 'Group', desc: 'Multiple products together' },
    { type: 'Behind Scenes', desc: 'Process documentation' }
  ];

  const tips = [
    'Create shot list day before shoot',
    'Order by setup to save time',
    'Include reference images',
    'Share with team/client for approval',
    'Build in buffer time for extras',
    'Mark must-haves vs optionals'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📋 Shot List Planning</h1>
        <p className="text-gray-400 mb-8">Organize your shoots for maximum efficiency</p>

        <h2 className="text-2xl font-bold mb-4">📊 Shot List Columns</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {columns.map((c, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{c.column}</h3>
              <p className="text-sm text-gray-400">{c.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📸 Common Shot Types</h2>
            {shotTypes.map((s, i) => (
              <div key={i} className="mb-3">
                <span className="text-cyan-400 font-semibold">{s.type}</span>
                <p className="text-sm text-gray-400">{s.desc}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Planning Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}