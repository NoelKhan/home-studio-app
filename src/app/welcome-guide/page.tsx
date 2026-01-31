'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WelcomeGuidePage() {
  const sections = [
    { section: 'Welcome Message', content: 'Personal introduction' },
    { section: 'What to Expect', content: 'Process overview' },
    { section: 'How to Prepare', content: 'Client tips' },
    { section: 'What to Wear', content: 'Wardrobe guide' },
    { section: 'Location Info', content: 'Where, parking, etc.' },
    { section: 'FAQ', content: 'Common questions' }
  ];

  const benefits = [
    { benefit: 'Sets expectations', value: 'Reduces anxiety' },
    { benefit: 'Professional image', value: 'Builds confidence' },
    { benefit: 'Saves time', value: 'Less Q&A back and forth' },
    { benefit: 'Better results', value: 'Prepared clients' }
  ];

  const tips = [
    'Send immediately after booking',
    'Brand consistently',
    'Include contact info',
    'Make it visual/engaging',
    'Keep it scannable',
    'Include timeline',
    'Add a personal touch',
    'Update seasonally'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👋 Welcome Guide</h1>
        <p className="text-gray-400 mb-8">Create exceptional client experience</p>

        <h2 className="text-2xl font-bold mb-4">📖 Guide Sections</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {sections.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-cyan-400">{s.section}</h3>
              <p className="text-sm text-gray-400">{s.content}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">✨ Benefits</h2>
            {benefits.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{b.benefit}</span>
                <span className="text-gray-400">{b.value}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Guide Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}