'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SebastiaoSalgadoPage() {
  const facts = [
    { fact: 'Born', detail: '1944, Brazil' },
    { fact: 'Known for', detail: 'Documentary, B&W' },
    { fact: 'Training', detail: 'Economist turned photographer' },
    { fact: 'Projects', detail: 'Workers, Genesis' }
  ];

  const works = [
    { image: 'Workers series', year: '1993' },
    { image: 'Migrations', year: '2000' },
    { image: 'Genesis', year: '2013' },
    { image: 'Gold Mine, Serra Pelada', year: '1986' }
  ];

  const lessons = [
    'Commit to long projects',
    'Black & white emotion',
    'Document humanity',
    'Tell complete stories',
    'Dedicate years to work',
    'Show human dignity',
    'Environmental awareness',
    'Photography as activism'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌍 Sebastião Salgado</h1>
        <p className="text-gray-400 mb-8">Documenting humanity</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-gray-400">📋 Quick Facts</h2>
            {facts.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-gray-300">{f.fact}</span>
                <span className="text-gray-500">{f.detail}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-gray-300">🖼️ Major Works</h2>
            {works.map((w, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-gray-300">{w.image}</span>
                <span className="text-gray-500">{w.year}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-gray-800 to-gray-700 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Salgado Lessons</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {lessons.map((l, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-gray-400">•</span>{l}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}