'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CertificationPage() {
  const certs = [
    { cert: 'PPA Certified', org: 'Professional Photographers of America' },
    { cert: 'CPP', org: 'Certified Professional Photographer' },
    { cert: 'Adobe Certified', org: 'Software proficiency' },
    { cert: 'PPOC', org: 'Photographers of Canada' }
  ];

  const benefits = [
    { benefit: 'Credibility', value: 'Client trust' },
    { benefit: 'Education', value: 'Structured learning' },
    { benefit: 'Networking', value: 'Community access' },
    { benefit: 'Marketing', value: 'Differentiation' }
  ];

  const tips = [
    'Research requirements',
    'Start with PPA if in US',
    'Portfolio submission needed',
    'Written exam component',
    'Continuing education required',
    'Worth the investment',
    'Display credentials',
    'Network through organizations'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📜 Certification</h1>
        <p className="text-gray-400 mb-8">Professional credentials</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-yellow-400">🏅 Certifications</h2>
            {certs.map((c, i) => (
              <div key={i} className="text-sm mb-2">
                <div className="text-yellow-400">{c.cert}</div>
                <div className="text-gray-400 text-xs">{c.org}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">✨ Benefits</h2>
            {benefits.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{b.benefit}</span>
                <span className="text-gray-400">{b.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-yellow-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Certification Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-yellow-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}