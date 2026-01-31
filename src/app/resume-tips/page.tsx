'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ResumeTipsPage() {
  const sections = [
    { section: 'Contact info', content: 'Website, email, phone' },
    { section: 'Summary', content: 'Specialization, style' },
    { section: 'Experience', content: 'Relevant work history' },
    { section: 'Skills', content: 'Technical, software' },
    { section: 'Education/Certs', content: 'Formal training' }
  ];

  const highlights = [
    { what: 'Notable clients', why: 'Credibility' },
    { what: 'Publications', why: 'Recognition' },
    { what: 'Awards', why: 'Validation' },
    { what: 'Exhibitions', why: 'Art credibility' },
    { what: 'Teaching', why: 'Expertise proof' }
  ];

  const tips = [
    'Portfolio > resume',
    'Keep it one page',
    'Customize per job',
    'Include website link',
    'Quantify achievements',
    'Professional formatting',
    'Proofread carefully',
    'PDF format best'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📄 Resume Tips</h1>
        <p className="text-gray-400 mb-8">Professional presentation</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-lime-400">📋 Sections</h2>
            {sections.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-lime-400">{s.section}</span>
                <span className="text-gray-500">{s.content}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">⭐ Highlights</h2>
            {highlights.map((h, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{h.what}</span>
                <span className="text-gray-500">{h.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-lime-900/50 to-green-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Resume Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-lime-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}