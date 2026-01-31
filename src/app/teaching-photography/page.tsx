'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TeachingPhotographyPage() {
  const opportunities = [
    { venue: 'Workshops', format: 'One-time/series' },
    { venue: 'Online courses', format: 'Pre-recorded' },
    { venue: 'Community college', format: 'Semester courses' },
    { venue: 'Private lessons', format: '1-on-1 coaching' },
    { venue: 'Corporate training', format: 'Business workshops' }
  ];

  const skills = [
    { skill: 'Communication', why: 'Explain clearly' },
    { skill: 'Patience', why: 'Allow learning pace' },
    { skill: 'Organization', why: 'Structured lessons' },
    { skill: 'Technical knowledge', why: 'Answer questions' },
    { skill: 'Enthusiasm', why: 'Inspire students' }
  ];

  const tips = [
    'Know your audience',
    'Create curriculum',
    'Hands-on practice',
    'Provide feedback',
    'Be patient always',
    'Share your passion',
    'Keep learning yourself',
    'Rewarding income stream'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👨‍🏫 Teaching Photography</h1>
        <p className="text-gray-400 mb-8">Share your knowledge</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">🏫 Opportunities</h2>
            {opportunities.map((o, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{o.venue}</span>
                <span className="text-gray-500">{o.format}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🎯 Teaching Skills</h2>
            {skills.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{s.skill}</span>
                <span className="text-gray-500">{s.why}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Teaching Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}