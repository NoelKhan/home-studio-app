'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function DeliveryTimelinePage() {
  const timelines = [
    { type: 'Portrait Session', sneak: '48-72 hrs', full: '2-3 weeks' },
    { type: 'Wedding', sneak: '24-48 hrs', full: '4-8 weeks' },
    { type: 'Commercial', sneak: 'Same day if needed', full: '1-2 weeks' },
    { type: 'Event', sneak: '24-48 hrs', full: '2-4 weeks' },
    { type: 'Product', sneak: 'N/A', full: '3-7 days' }
  ];

  const workflow = [
    { step: 'Import & Backup', time: 'Day of shoot' },
    { step: 'Culling', time: 'Days 1-2' },
    { step: 'Basic Edits', time: 'Days 3-7' },
    { step: 'Advanced Retouching', time: 'Week 2' },
    { step: 'Gallery Prep', time: 'Week 2-3' },
    { step: 'Delivery', time: 'By deadline' }
  ];

  const tips = [
    'Set clear expectations upfront',
    'Build buffer into timelines',
    'Communicate any delays early',
    'Under-promise, over-deliver',
    'Send sneak peeks to excited clients',
    'Use scheduling tools',
    'Batch similar projects',
    'Charge rush fees when needed'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📅 Delivery Timeline</h1>
        <p className="text-gray-400 mb-8">Set and manage delivery expectations</p>

        <h2 className="text-2xl font-bold mb-4">⏱️ Typical Timelines</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {timelines.map((t, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{t.type}</h3>
              <p className="text-sm text-cyan-400">Sneak peek: {t.sneak}</p>
              <p className="text-xs text-gray-400">Full gallery: {t.full}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📋 Post-Shoot Workflow</h2>
            {workflow.map((w, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{w.step}</span>
                <span className="text-gray-400">{w.time}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Timeline Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}