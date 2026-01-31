'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ContentCalendarPage() {
  const planningCycle = [
    { phase: 'Monthly', task: 'Set themes and goals' },
    { phase: 'Weekly', task: 'Schedule specific posts' },
    { phase: 'Daily', task: 'Engage and adjust' }
  ];

  const calendarTools = [
    { tool: 'Later', cost: 'Free/Paid' },
    { tool: 'Planoly', cost: '$13/mo' },
    { tool: 'Notion', cost: 'Free' },
    { tool: 'Google Calendar', cost: 'Free' },
    { tool: 'Trello', cost: 'Free' }
  ];

  const contentIdeas = [
    { day: 'Monday', idea: 'Portfolio highlight' },
    { day: 'Tuesday', idea: 'Tip or tutorial' },
    { day: 'Wednesday', idea: 'Behind the scenes' },
    { day: 'Thursday', idea: 'Client feature/testimonial' },
    { day: 'Friday', idea: 'Fun/personal post' }
  ];

  const tips = [
    'Plan content 2-4 weeks ahead',
    'Leave room for spontaneous posts',
    'Batch create content when inspired',
    'Repurpose content across platforms',
    'Track what performs well',
    'Adjust based on analytics'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📅 Content Calendar</h1>
        <p className="text-gray-400 mb-8">Plan and organize your social content</p>

        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {planningCycle.map((p, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4 text-center">
              <h3 className="font-semibold text-purple-400">{p.phase}</h3>
              <p className="text-sm text-gray-400">{p.task}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🛠️ Calendar Tools</h2>
            {calendarTools.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.tool}</span>
                <span className="text-green-400">{t.cost}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📝 Weekly Ideas</h2>
            {contentIdeas.map((c, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-yellow-400">{c.day}</span>
                <span className="text-gray-400">{c.idea}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Planning Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}