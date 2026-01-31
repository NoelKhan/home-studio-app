'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function AiWorkflowPage() {
  const stages = [
    { stage: 'Import/Cull', ai: 'Auto-sort, face detect' },
    { stage: 'Selection', ai: 'Best shot picker' },
    { stage: 'Editing', ai: 'Auto enhance, batch' },
    { stage: 'Export', ai: 'Smart presets' }
  ];

  const tools = [
    { tool: 'Aftershoot', function: 'Culling + editing' },
    { tool: 'ImagenAI', function: 'Personal AI editing' },
    { tool: 'Narrative Select', function: 'Wedding culling' },
    { tool: 'Photo Mechanic+', function: 'Pro workflow' }
  ];

  const tips = [
    'AI speeds bulk work',
    'Human eye for selects',
    'Train AI to your style',
    'Quality check outputs',
    'Batch similar shots',
    'Backup before AI',
    'Learn each tool well',
    'Balance speed vs quality'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚙️ AI Workflow</h1>
        <p className="text-gray-400 mb-8">Integrate AI into editing flow</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">📋 Workflow Stages</h2>
            {stages.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{s.stage}</span>
                <span className="text-gray-400">{s.ai}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🛠️ Workflow Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.tool}</span>
                <span className="text-gray-400">{t.function}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-emerald-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 AI Workflow Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-emerald-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}