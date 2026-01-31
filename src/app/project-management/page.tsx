'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ProjectManagementPage() {
  const phases = [
    { phase: 'Planning', tasks: 'Scope, timeline, resources' },
    { phase: 'Pre-Production', tasks: 'Location, talent, equipment' },
    { phase: 'Production', tasks: 'Shooting, documentation' },
    { phase: 'Post-Production', tasks: 'Editing, review, delivery' },
    { phase: 'Closeout', tasks: 'Archive, invoice, feedback' }
  ];

  const tools = [
    { tool: 'Notion', best: 'All-in-one workspace', cost: 'Free/Paid' },
    { tool: 'Trello', best: 'Visual boards', cost: 'Free/Paid' },
    { tool: 'Asana', best: 'Team collaboration', cost: 'Free/Paid' },
    { tool: 'HoneyBook', best: 'Photography specific', cost: '$39/mo' }
  ];

  const tips = [
    'Use project templates',
    'Set realistic deadlines',
    'Track time accurately',
    'Document everything',
    'Review and improve process'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📁 Project Management</h1>
        <p className="text-gray-400 mb-8">Organize your photography projects</p>

        <h2 className="text-2xl font-bold mb-4">📊 Project Phases</h2>
        <div className="grid sm:grid-cols-5 gap-4 mb-8">
          {phases.map((p, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4 text-center">
              <h3 className="font-semibold text-purple-400">{p.phase}</h3>
              <p className="text-xs text-gray-400">{p.tasks}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🛠️ PM Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="mb-3">
                <div className="flex justify-between"><span className="text-cyan-400 font-semibold">{t.tool}</span><span className="text-green-400">{t.cost}</span></div>
                <p className="text-xs text-gray-400">{t.best}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 PM Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}