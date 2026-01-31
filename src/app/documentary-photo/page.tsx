'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DocumentaryPhotoPage() {
  const approaches = [
    { approach: 'Long-term project', desc: 'Deep dive over months/years' },
    { approach: 'Day-in-the-life', desc: 'Full day following subject' },
    { approach: 'Photo essay', desc: 'Story through images' },
    { approach: 'Social documentary', desc: 'Issues, communities' },
    { approach: 'Historical record', desc: 'Document for future' }
  ];

  const ethics = [
    { principle: 'Informed consent', why: 'Subjects know purpose' },
    { principle: 'Truthfulness', why: 'Don\'t stage or manipulate' },
    { principle: 'Respect', why: 'Dignity of subjects' },
    { principle: 'Context', why: 'Fair representation' },
    { principle: 'Impact', why: 'Consider consequences' }
  ];

  const tips = [
    'Build trust with subjects',
    'Research your topic',
    'Be patient and present',
    'Capture variety',
    'Tell the full story',
    'Keep notes and captions',
    'Ethical considerations first',
    'Long-term commitment'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📰 Documentary Photography</h1>
        <p className="text-gray-400 mb-8">Real stories, real life</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📋 Approaches</h2>
            {approaches.map((a, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-blue-400">{a.approach}</div>
                <div className="text-gray-500">{a.desc}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">⚖️ Ethics</h2>
            {ethics.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{e.principle}</span>
                <span className="text-gray-500">{e.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Documentary Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}