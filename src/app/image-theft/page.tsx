'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ImageTheftPage() {
  const steps = [
    { step: 'Document', action: 'Screenshot with date' },
    { step: 'Research', action: 'Find all instances' },
    { step: 'Contact', action: 'Request removal' },
    { step: 'DMCA', action: 'File takedown' },
    { step: 'Legal', action: 'Consider attorney' }
  ];

  const prevention = [
    { method: 'Watermarks', effectiveness: 'Medium' },
    { method: 'Low-res only', effectiveness: 'High' },
    { method: 'Right-click disable', effectiveness: 'Low' },
    { method: 'Copyright notice', effectiveness: 'Medium' },
    { method: 'Registration', effectiveness: 'High legal' }
  ];

  const tips = [
    'Reverse image search regularly',
    'Keep original files',
    'Document everything',
    'Know your rights',
    'Act quickly',
    'Stay professional',
    'Consider costs vs benefits',
    'Register copyright'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🚨 Image Theft</h1>
        <p className="text-gray-400 mb-8">Protect and respond</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">⚡ Response Steps</h2>
            {steps.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{i+1}. {s.step}</span>
                <span className="text-gray-400">{s.action}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🛡️ Prevention</h2>
            {prevention.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{p.method}</span>
                <span className="text-gray-400">{p.effectiveness}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Protection Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}