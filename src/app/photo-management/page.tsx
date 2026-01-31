'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoManagementPage() {
  const strategies = [
    { strategy: 'Date folders', structure: 'YYYY/MM/DD' },
    { strategy: 'Project folders', structure: 'Client/Project' },
    { strategy: 'Hybrid', structure: 'Year/Client/Date' },
    { strategy: 'Catalog only', structure: 'One big folder' }
  ];

  const tools = [
    { tool: 'Adobe Bridge', type: 'Browser' },
    { tool: 'Lightroom', type: 'Catalog' },
    { tool: 'Photo Mechanic+', type: 'DAM' },
    { tool: 'NAS systems', type: 'Storage' }
  ];

  const tips = [
    'Consistent naming!',
    '3-2-1 backup rule',
    'Keywords help search',
    'Reject ruthlessly',
    'Archive completed work',
    'External drives backup',
    'Cloud sync selects',
    'Catalog regularly'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📁 Photo Management</h1>
        <p className="text-gray-400 mb-8">Organize your library</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📂 Strategies</h2>
            {strategies.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{s.strategy}</span>
                <span className="text-gray-400">{s.structure}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🛠️ Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{t.tool}</span>
                <span className="text-gray-400">{t.type}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Organization Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}