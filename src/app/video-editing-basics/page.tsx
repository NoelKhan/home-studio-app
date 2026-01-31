'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function VideoEditingBasicsPage() {
  const software = [
    { app: 'DaVinci Resolve', price: 'Free/paid', best: 'Color grading, full suite' },
    { app: 'Adobe Premiere Pro', price: 'Subscription', best: 'Industry standard' },
    { app: 'Final Cut Pro', price: '$300 one-time', best: 'Mac, fast, intuitive' },
    { app: 'iMovie', price: 'Free (Mac)', best: 'Beginner friendly' },
    { app: 'CapCut', price: 'Free', best: 'Mobile, social media' }
  ];

  const workflow = [
    { step: 'Import', action: 'Organize clips into bins' },
    { step: 'Assembly', action: 'Rough cut, story structure' },
    { step: 'Fine cut', action: 'Trim, pace, timing' },
    { step: 'B-roll', action: 'Cover cuts, add visuals' },
    { step: 'Audio', action: 'Music, SFX, levels' },
    { step: 'Color', action: 'Correction, grading' },
    { step: 'Export', action: 'Render final output' }
  ];

  const tips = [
    'Organize before editing',
    'Cut on action/movement',
    'J and L cuts smooth audio',
    'Less is more',
    'Music drives emotion',
    'Color correct before grade',
    'Save versions frequently',
    'Watch full timeline often'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">✂️ Video Editing Basics</h1>
        <p className="text-gray-400 mb-8">Post-production essentials</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">💻 Software</h2>
            {software.map((s, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-purple-400">{s.app} <span className="text-gray-600">({s.price})</span></div>
                <div className="text-gray-500">{s.best}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-violet-400">📋 Workflow</h2>
            {workflow.map((w, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-violet-400">{i+1}. {w.step}</span>
                <span className="text-gray-500">{w.action}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-purple-900/50 to-violet-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Editing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}