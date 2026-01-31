'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MedicalPhotoPage() {
  const types = [
    { type: 'Clinical', purpose: 'Patient documentation' },
    { type: 'Surgical', purpose: 'Procedure records' },
    { type: 'Dermatological', purpose: 'Skin conditions' },
    { type: 'Dental', purpose: 'Oral health records' },
    { type: 'Ophthalmic', purpose: 'Eye examination' }
  ];

  const requirements = [
    { req: 'Consent', detail: 'Patient written permission' },
    { req: 'HIPAA compliance', detail: 'Privacy protection' },
    { req: 'Standardization', detail: 'Consistent technique' },
    { req: 'Color accuracy', detail: 'Calibrated display' },
    { req: 'Documentation', detail: 'Detailed metadata' }
  ];

  const tips = [
    'Consistent lighting',
    'Standard positioning',
    'Scale reference included',
    'Before/after series',
    'Clean backgrounds',
    'Accurate colors critical',
    'Secure file storage',
    'Professional training'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏥 Medical Photography</h1>
        <p className="text-gray-400 mb-8">Clinical documentation</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📋 Photo Types</h2>
            {types.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.type}</span>
                <span className="text-gray-500">{t.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">⚠️ Requirements</h2>
            {requirements.map((r, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{r.req}</span>
                <span className="text-gray-500">{r.detail}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Medical Photo Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}