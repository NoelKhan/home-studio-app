'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ImageNamingPage() {
  const conventions = [
    { format: 'Date_Client_Number', example: '20240115_Smith_001.jpg' },
    { format: 'Client_Date_Seq', example: 'Smith_2024-01-15_001.jpg' },
    { format: 'Project_Desc_Num', example: 'Wedding_Ceremony_001.jpg' },
    { format: 'YYYYMMDD_Type_Seq', example: '20240115_portrait_001.jpg' }
  ];

  const elements = [
    { element: 'Date', format: 'YYYYMMDD or YYYY-MM-DD' },
    { element: 'Client/Project', format: 'Name or code' },
    { element: 'Sequence', format: '001, 002, 003...' },
    { element: 'Descriptor', format: 'Type or scene' },
    { element: 'Version', format: '_v1, _final, _edit' }
  ];

  const tips = [
    'Choose one system and stick to it',
    'Avoid spaces (use underscores)',
    'Keep names readable',
    'Include date for sorting',
    'Use leading zeros (001 not 1)',
    'Add version indicators',
    'Consider batch renaming tools',
    'Document your naming convention'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📝 Image Naming</h1>
        <p className="text-gray-400 mb-8">Organize files with consistent naming</p>

        <h2 className="text-2xl font-bold mb-4">📋 Naming Conventions</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          {conventions.map((c, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{c.format}</h3>
              <p className="text-sm text-cyan-400">{c.example}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🧩 Name Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{e.element}</span>
                <span className="text-gray-400">{e.format}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Naming Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}