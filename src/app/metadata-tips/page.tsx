'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MetadataTipsPage() {
  const fields = [
    { field: 'Title', purpose: 'Image name/description' },
    { field: 'Creator', purpose: 'Photographer name' },
    { field: 'Copyright', purpose: 'Ownership statement' },
    { field: 'Keywords', purpose: 'Search terms' },
    { field: 'Caption', purpose: 'Image description' },
    { field: 'Location', purpose: 'Where shot' }
  ];

  const iptcVsExif = [
    { type: 'EXIF', content: 'Camera settings, date, technical' },
    { type: 'IPTC', content: 'Creator info, copyright, keywords' },
    { type: 'XMP', content: 'Adobe metadata standard' }
  ];

  const tips = [
    'Add copyright to all images',
    'Use consistent naming',
    'Include contact info',
    'Add keywords for searchability',
    'Create metadata templates',
    'Embed on export',
    'Preserve when editing',
    'Verify metadata is retained'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📊 Metadata Tips</h1>
        <p className="text-gray-400 mb-8">Manage image information</p>

        <h2 className="text-2xl font-bold mb-4">📝 Key Metadata Fields</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {fields.map((f, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{f.field}</h3>
              <p className="text-sm text-gray-400">{f.purpose}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📁 Metadata Types</h2>
            {iptcVsExif.map((m, i) => (
              <div key={i} className="mb-2">
                <span className="text-blue-400 font-semibold">{m.type}</span>
                <p className="text-xs text-gray-400">{m.content}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Metadata Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}