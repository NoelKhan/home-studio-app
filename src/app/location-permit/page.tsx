'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function LocationPermitPage() {
  const permitTypes = [
    { type: 'Public Park', need: 'Usually for commercial/large crews' },
    { type: 'City Property', need: 'Most cities require permits' },
    { type: 'Private Business', need: 'Owner permission' },
    { type: 'National Park', need: 'Commercial permit required' },
    { type: 'Beach', need: 'Varies by municipality' }
  ];

  const questions = [
    'Is this commercial or personal use?',
    'How many people in crew?',
    'Will you use lighting equipment?',
    'Will you block public access?',
    'Do you need insurance?',
    'What are the fees?'
  ];

  const tips = [
    'Research requirements early',
    'Apply weeks in advance',
    'Carry permit on location',
    'Have liability insurance',
    'Leave location as found',
    'Be respectful of others',
    'Know backup locations',
    'Build relationships with venues'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📜 Location Permit</h1>
        <p className="text-gray-400 mb-8">Navigate location permissions</p>

        <h2 className="text-2xl font-bold mb-4">📋 Permit Requirements</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {permitTypes.map((p, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-cyan-400">{p.type}</h3>
              <p className="text-sm text-gray-400">{p.need}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">❓ Questions to Ask</h2>
            {questions.map((q, i) => <div key={i} className="text-sm text-gray-300 mb-2">• {q}</div>)}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Permit Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}