'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function VisualLiteracyPage() {
  const skills = [
    { skill: 'Reading images', ability: 'Decode meaning' },
    { skill: 'Context awareness', ability: 'Understand placement' },
    { skill: 'Critical analysis', ability: 'Question intent' },
    { skill: 'Historical knowledge', ability: 'Reference understanding' },
    { skill: 'Cultural sensitivity', ability: 'Multiple perspectives' }
  ];

  const elements = [
    { element: 'Composition', analyze: 'How arranged' },
    { element: 'Light', analyze: 'Mood, direction' },
    { element: 'Subject', analyze: 'What, why' },
    { element: 'Context', analyze: 'Where, when' },
    { element: 'Meaning', analyze: 'Connotation' }
  ];

  const tips = [
    'We\'re flooded with images',
    'Learn to read critically',
    'Question what you see',
    'Consider the source',
    'Understand manipulation',
    'Context shapes meaning',
    'Images have power',
    'Be media literate'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👁️ Visual Literacy</h1>
        <p className="text-gray-400 mb-8">Reading photographs</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-fuchsia-400">🧠 Skills</h2>
            {skills.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-fuchsia-400">{s.skill}</span>
                <span className="text-gray-500">{s.ability}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">🔍 Analysis Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{e.element}</span>
                <span className="text-gray-500">{e.analyze}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-fuchsia-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Visual Understanding</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-fuchsia-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}