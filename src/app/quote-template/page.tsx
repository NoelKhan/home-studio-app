'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function QuoteTemplatePage() {
  const sections = [
    { section: 'Project Summary', content: 'What they want' },
    { section: 'Package/Services', content: 'What\'s included' },
    { section: 'Pricing Breakdown', content: 'Line items, totals' },
    { section: 'Timeline', content: 'Dates, deliverables' },
    { section: 'Terms', content: 'Deposit, cancellation' },
    { section: 'Validity', content: 'Quote expiration' }
  ];

  const psychology = [
    { tip: 'Lead with value', why: 'Before price' },
    { tip: 'Offer 3 options', why: 'Middle usually chosen' },
    { tip: 'Include testimonial', why: 'Social proof' },
    { tip: 'Clear next steps', why: 'Easy to book' }
  ];

  const tips = [
    'Respond quickly to inquiries',
    'Personalize each quote',
    'Be clear on inclusions',
    'State what\'s NOT included',
    'Set expiration date',
    'Include clear CTA',
    'Follow up if no response',
    'Track conversion rate'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💵 Quote Template</h1>
        <p className="text-gray-400 mb-8">Create compelling project quotes</p>

        <h2 className="text-2xl font-bold mb-4">📋 Quote Sections</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {sections.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{s.section}</h3>
              <p className="text-sm text-gray-400">{s.content}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🧠 Quote Psychology</h2>
            {psychology.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{p.tip}</span>
                <span className="text-gray-400">{p.why}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Quote Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}