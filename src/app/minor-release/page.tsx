'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function MinorReleasePage() {
  const requirements = [
    { req: 'Parent Signature', desc: 'Legal guardian must sign' },
    { req: 'Parent Present', desc: 'During shoot recommended' },
    { req: 'Age Stated', desc: 'Document minor\'s age' },
    { req: 'Limited Use', desc: 'Consider usage restrictions' },
    { req: 'Parent ID', desc: 'Verify guardian identity' }
  ];

  const considerations = [
    { item: 'School Photos', note: 'Different rules may apply' },
    { item: 'Sports/Events', note: 'May have blanket releases' },
    { item: 'Commercial Use', note: 'Extra caution needed' },
    { item: 'Social Media', note: 'Parent should approve' }
  ];

  const tips = [
    'Always get parent/guardian signature',
    'Verify relationship if possible',
    'Keep parent informed of all uses',
    'Consider no-nude policies',
    'Document shoot environment',
    'Have another adult present',
    'Know local laws',
    'When in doubt, don\'t shoot'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👶 Minor Release</h1>
        <p className="text-gray-400 mb-8">Photographing minors responsibly</p>

        <h2 className="text-2xl font-bold mb-4">📋 Requirements</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {requirements.map((r, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-yellow-400">{r.req}</h3>
              <p className="text-sm text-gray-400">{r.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-yellow-900/50 to-orange-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚠️ Special Considerations</h2>
            {considerations.map((c, i) => (
              <div key={i} className="mb-2">
                <span className="text-yellow-400 font-semibold">{c.item}</span>
                <p className="text-xs text-gray-400">{c.note}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Minor Release Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}