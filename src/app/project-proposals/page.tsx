'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ProjectProposalsPage() {
  const sections = [
    { section: 'Executive summary', purpose: 'Overview, hook' },
    { section: 'Scope of work', purpose: 'Deliverables detail' },
    { section: 'Timeline', purpose: 'Project schedule' },
    { section: 'Investment', purpose: 'Pricing, packages' },
    { section: 'Terms', purpose: 'Contract basics' }
  ];

  const elements = [
    { element: 'Relevant portfolio', impact: 'Prove capability' },
    { element: 'Testimonials', impact: 'Social proof' },
    { element: 'About section', impact: 'Personal connection' },
    { element: 'Clear CTA', impact: 'Next steps' },
    { element: 'Professional design', impact: 'First impression' }
  ];

  const tips = [
    'Customize each proposal',
    'Address their needs',
    'Show relevant work',
    'Clear pricing options',
    'Include deadline',
    'Easy to sign',
    'Follow up promptly',
    'Stand out from competition'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📋 Project Proposals</h1>
        <p className="text-gray-400 mb-8">Winning client projects</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-teal-400">📄 Sections</h2>
            {sections.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-teal-400">{s.section}</span>
                <span className="text-gray-500">{s.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">✨ Key Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{e.element}</span>
                <span className="text-gray-500">{e.impact}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-teal-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Proposal Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-teal-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}