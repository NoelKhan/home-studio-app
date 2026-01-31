'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FileOrganizationPage() {
  const naming = [
    { pattern: 'YYYYMMDD_ProjectName_001', type: 'Date-first' },
    { pattern: 'Client_Project_YYYYMMDD_001', type: 'Client-first' },
    { pattern: 'Location_Subject_Date_001', type: 'Location-first' },
    { pattern: 'Genre_Date_Sequence', type: 'Category-first' }
  ];

  const structure = [
    { folder: 'RAW', contains: 'Original files' },
    { folder: 'Selects', contains: 'Culled images' },
    { folder: 'Edited', contains: 'Processed files' },
    { folder: 'Exports', contains: 'Final deliveries' }
  ];

  const tips = [
    'Consistent naming always',
    'Date format: YYYYMMDD',
    'No spaces in filenames',
    'Use underscores/dashes',
    'Keep RAW separate',
    'Document your system',
    'Metadata helps searches',
    'Review organization yearly'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📂 File Organization</h1>
        <p className="text-gray-400 mb-8">Structured library management</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">📝 Naming Conventions</h2>
            {naming.map((n, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-teal-400 font-mono">{n.pattern}</div>
                <div className="text-gray-400 text-xs">{n.type}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">📁 Folder Structure</h2>
            {structure.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{s.folder}/</span>
                <span className="text-gray-400">{s.contains}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-teal-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Organization Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-teal-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}