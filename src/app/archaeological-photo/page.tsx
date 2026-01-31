'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ArchaeologicalPhotoPage() {
  const subjects = [
    { subject: 'Excavation sites', needs: 'Wide context, progress' },
    { subject: 'Artifacts', needs: 'Detail, scale reference' },
    { subject: 'Stratigraphy', needs: 'Layer documentation' },
    { subject: 'Features', needs: 'In-situ positioning' },
    { subject: 'Conservation', needs: 'Before/after records' }
  ];

  const standards = [
    { standard: 'Scale bars', purpose: 'Size reference' },
    { standard: 'North arrow', purpose: 'Orientation' },
    { standard: 'Color chart', purpose: 'Color calibration' },
    { standard: 'Photo boards', purpose: 'Site/artifact ID' },
    { standard: 'Multiple angles', purpose: '3D understanding' }
  ];

  const tips = [
    'Document in context',
    'Include scale always',
    'Consistent lighting',
    'RAW for flexibility',
    'Detailed records',
    'Multiple perspectives',
    'Clean artifacts carefully',
    'Archival storage'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏛️ Archaeological Photography</h1>
        <p className="text-gray-400 mb-8">Documenting history</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📷 Subject Types</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{s.subject}</span>
                <span className="text-gray-500">{s.needs}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">📋 Standards</h2>
            {standards.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{s.standard}</span>
                <span className="text-gray-500">{s.purpose}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-amber-900/50 to-yellow-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Archaeological Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-amber-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}