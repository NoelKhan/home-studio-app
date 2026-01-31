'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FolderStructurePage() {
  const structure = [
    { level: 'Year', example: '2024/' },
    { level: '└ Client/Project', example: 'Smith_Wedding/' },
    { level: '  └ RAW', example: 'Original files' },
    { level: '  └ Selects', example: 'Culled images' },
    { level: '  └ Edits', example: 'Processed files' },
    { level: '  └ Export', example: 'Client deliverables' },
    { level: '  └ Archive', example: 'Final backup' }
  ];

  const subFolders = [
    { folder: 'RAW', content: 'Unedited camera files' },
    { folder: 'Selects', content: 'Images to edit' },
    { folder: 'WIP', content: 'Work in progress' },
    { folder: 'Final', content: 'Completed edits' },
    { folder: 'Web', content: 'Web-sized exports' },
    { folder: 'Print', content: 'Print-ready files' }
  ];

  const tips = [
    'Create template folder structure',
    'Use consistent naming',
    'Date-based top level organization',
    'Separate RAW from edits',
    'Keep deliverables in own folder',
    'Include project documentation',
    'Archive completed projects',
    'Regularly clean up temp files'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📁 Folder Structure</h1>
        <p className="text-gray-400 mb-8">Organize your photo library</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📂 Hierarchy</h2>
            {structure.map((s, i) => (
              <div key={i} className="text-sm mb-1 font-mono">
                <span className="text-blue-400">{s.level}</span>
                <span className="text-gray-400 ml-2">{s.example}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">📦 Sub-Folders</h2>
            {subFolders.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{f.folder}</span>
                <span className="text-gray-400">{f.content}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Organization Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}