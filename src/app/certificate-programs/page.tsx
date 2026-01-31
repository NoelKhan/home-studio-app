'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CertificateProgramsPage() {
  const options = [
    { program: 'NYIP', focus: 'Complete photography' },
    { program: 'PPA Certification', focus: 'Professional standard' },
    { program: 'Adobe Certification', focus: 'Software mastery' },
    { program: 'Drone pilot (Part 107)', focus: 'Aerial legal' },
    { program: 'Community college', focus: 'Local, affordable' }
  ];

  const benefits = [
    { benefit: 'Structured learning', value: 'Clear path' },
    { benefit: 'Credential', value: 'Professional credibility' },
    { benefit: 'Focused curriculum', value: 'Goal-oriented' },
    { benefit: 'Shorter duration', value: '6-18 months' },
    { benefit: 'Lower cost', value: 'vs degree programs' }
  ];

  const tips = [
    'Research accreditation',
    'Check industry value',
    'Compare costs',
    'Flexible schedules',
    'Online options available',
    'Portfolio building',
    'Networking included',
    'Good stepping stone'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📜 Certificate Programs</h1>
        <p className="text-gray-400 mb-8">Professional certifications</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">📋 Options</h2>
            {options.map((o, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{o.program}</span>
                <span className="text-gray-500">{o.focus}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">✨ Benefits</h2>
            {benefits.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{b.benefit}</span>
                <span className="text-gray-500">{b.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Certificate Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-indigo-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}