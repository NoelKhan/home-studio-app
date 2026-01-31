'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PhotoDegreePage() {
  const degrees = [
    { degree: 'BFA Photography', years: '4 years' },
    { degree: 'BA Visual Arts', years: '4 years' },
    { degree: 'AA Photography', years: '2 years' },
    { degree: 'MFA Photography', years: '2-3 years' }
  ];

  const schools = [
    { school: 'SCAD', known: 'Commercial focus' },
    { school: 'SVA', known: 'NYC industry' },
    { school: 'RIT', known: 'Technical excellence' },
    { school: 'Brooks Institute', known: 'Comprehensive' }
  ];

  const tips = [
    'Consider ROI carefully',
    'Degree not required',
    'Network is valuable',
    'Portfolio matters more',
    'Intern while studying',
    'Build relationships',
    'Document everything',
    'Start working before graduating'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎓 Photo Degrees</h1>
        <p className="text-gray-400 mb-8">Formal degree programs</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📜 Degree Types</h2>
            {degrees.map((d, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{d.degree}</span>
                <span className="text-gray-400">{d.years}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">🏛️ Notable Schools</h2>
            {schools.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{s.school}</span>
                <span className="text-gray-400">{s.known}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Degree Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}