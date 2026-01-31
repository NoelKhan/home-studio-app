'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function RooftopPhotoPage() {
  const subjects = [
    { subject: 'Skylines', approach: 'Wide panoramas' },
    { subject: 'Looking down', approach: 'Streets, patterns' },
    { subject: 'Architectural details', approach: 'Unique angles' },
    { subject: 'Sunrise/sunset', approach: 'Unobstructed views' },
    { subject: 'Night lights', approach: 'Long exposure cityscapes' }
  ];

  const access = [
    { method: 'Hotels', notes: 'Rooftop bars, restaurants' },
    { method: 'Observation decks', notes: 'Public, ticketed' },
    { method: 'Parking garages', notes: 'Open rooftops' },
    { method: 'Private buildings', notes: 'Permission required' },
    { method: 'Tours', notes: 'Photography-specific access' }
  ];

  const tips = [
    'Arrive for golden hour',
    'Tripod for night shots',
    'Check wind conditions',
    'Secure loose items',
    'Legal access only',
    'Layer clothing',
    'Wide + telephoto combo',
    'Scout in daytime first'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏗️ Rooftop Photography</h1>
        <p className="text-gray-400 mb-8">Elevated perspectives</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-sky-400">📷 Subjects</h2>
            {subjects.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-sky-400">{s.subject}</span>
                <span className="text-gray-500">{s.approach}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🔑 Access</h2>
            {access.map((a, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{a.method}</span>
                <span className="text-gray-500">{a.notes}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-sky-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Rooftop Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-sky-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}