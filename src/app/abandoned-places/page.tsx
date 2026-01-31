'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AbandonedPlacesPage() {
  const subjects = [
    { subject: 'Buildings', approach: 'Wide, decay, atmosphere' },
    { subject: 'Details', approach: 'Peeling paint, objects' },
    { subject: 'Windows', approach: 'Light rays, framing' },
    { subject: 'Furniture', approach: 'Left behind stories' },
    { subject: 'Nature reclaiming', approach: 'Plants, decay' }
  ];

  const safety = [
    { concern: 'Structure', precaution: 'Assess stability' },
    { concern: 'Floor', precaution: 'Watch for holes' },
    { concern: 'Air quality', precaution: 'Mask for dust/asbestos' },
    { concern: 'Access', precaution: 'Legal permission' },
    { concern: 'Company', precaution: 'Never explore alone' }
  ];

  const tips = [
    'Safety first always',
    'Legal access only',
    'Bring buddy system',
    'Flashlight essential',
    'Wide angle for interiors',
    'Tripod for low light',
    'Tell someone location',
    'Leave no trace'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏚️ Abandoned Places</h1>
        <p className="text-gray-400 mb-8">Urban exploration</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-gray-400">📷 Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-gray-300">{s.subject}</span>
                <span className="text-gray-500">{s.approach}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">⚠️ Safety</h2>
            {safety.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{s.concern}</span>
                <span className="text-gray-500">{s.precaution}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-800/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">⚠️ Essential Safety</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}