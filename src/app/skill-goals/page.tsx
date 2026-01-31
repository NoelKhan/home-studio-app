'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SkillGoalsPage() {
  const areas = [
    { area: 'Technical', examples: 'Exposure, focus, composition' },
    { area: 'Lighting', examples: 'Natural, flash, studio' },
    { area: 'Posing', examples: 'Direction, flow' },
    { area: 'Editing', examples: 'Color, retouching' },
    { area: 'Business', examples: 'Marketing, sales' }
  ];

  const framework = [
    { step: 'Assess current level', how: 'Self-evaluate honestly' },
    { step: 'Set specific goals', how: 'SMART goals' },
    { step: 'Create action plan', how: 'Steps + timeline' },
    { step: 'Track progress', how: 'Document regularly' },
    { step: 'Adjust as needed', how: 'Review quarterly' }
  ];

  const tips = [
    'Be specific',
    'Set deadlines',
    'Make measurable',
    'Break into steps',
    'Track progress',
    'Celebrate wins',
    'Learn from failures',
    'Review regularly'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎯 Skill Goals</h1>
        <p className="text-gray-400 mb-8">Plan your growth</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📊 Skill Areas</h2>
            {areas.map((a, i) => (
              <div key={i} className="mb-2">
                <span className="text-blue-400">{a.area}</span>
                <p className="text-xs text-gray-400">{a.examples}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📋 Framework</h2>
            {framework.map((f, i) => (
              <div key={i} className="mb-2">
                <span className="text-green-400">{f.step}</span>
                <p className="text-xs text-gray-400">{f.how}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-green-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Goal Setting Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}