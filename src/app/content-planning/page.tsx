'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ContentPlanningPage() {
  const pillars = [
    { pillar: 'Educational', examples: 'Tips, tutorials, how-tos' },
    { pillar: 'Inspirational', examples: 'Best work, quotes' },
    { pillar: 'Behind the scenes', examples: 'Process, setup' },
    { pillar: 'Personal', examples: 'Story, values' },
    { pillar: 'Promotional', examples: 'Services, offers' }
  ];

  const tools = [
    { tool: 'Later', best: 'Visual planning' },
    { tool: 'Planoly', best: 'Instagram focus' },
    { tool: 'Notion', best: 'All-in-one planning' },
    { tool: 'Trello', best: 'Kanban boards' },
    { tool: 'Google Calendar', best: 'Simple scheduling' }
  ];

  const tips = [
    'Batch content creation',
    'Plan 2-4 weeks ahead',
    'Mix content types',
    'Leave room for trending',
    'Repurpose content',
    'Track what works',
    'Schedule strategically',
    'Stay consistent'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📅 Content Planning</h1>
        <p className="text-gray-400 mb-8">Organizing your content strategy</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📋 Content Pillars</h2>
            {pillars.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{p.pillar}</span>
                <span className="text-gray-500">{p.examples}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">🛠️ Planning Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{t.tool}</span>
                <span className="text-gray-500">{t.best}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-indigo-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Planning Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}