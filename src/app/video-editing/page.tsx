'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function VideoEditingPage() {
  const software = [
    { app: 'DaVinci Resolve', level: 'Free pro-level' },
    { app: 'Adobe Premiere', level: 'Industry standard' },
    { app: 'Final Cut Pro', level: 'Mac professional' },
    { app: 'iMovie', level: 'Beginner free' },
    { app: 'CapCut', level: 'Mobile/simple' }
  ];

  const workflow = [
    { step: 'Import/organize', purpose: 'Sort footage' },
    { step: 'Rough cut', purpose: 'Basic assembly' },
    { step: 'Fine cut', purpose: 'Timing, pacing' },
    { step: 'Audio', purpose: 'Music, sound' },
    { step: 'Color/export', purpose: 'Final polish' }
  ];

  const tips = [
    'Organize before editing',
    'Start with rough cut',
    'Cut on action',
    'Use keyboard shortcuts',
    'Listen to the audio',
    'Match action cuts',
    'Less is more',
    'Save versions often'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">✂️ Video Editing</h1>
        <p className="text-gray-400 mb-8">Post-production basics</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">💻 Software</h2>
            {software.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{s.app}</span>
                <span className="text-gray-500">{s.level}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">📋 Workflow</h2>
            {workflow.map((w, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-pink-400">{w.step}</span>
                <span className="text-gray-500">{w.purpose}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-rose-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Editing Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-rose-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}