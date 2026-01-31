'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CRMSystemPage() {
  const features = [
    { feature: 'Contact Management', use: 'Track all clients' },
    { feature: 'Lead Tracking', use: 'Pipeline management' },
    { feature: 'Email Automation', use: 'Scheduled follow-ups' },
    { feature: 'Task Management', use: 'To-do reminders' },
    { feature: 'Reporting', use: 'Business insights' }
  ];

  const platforms = [
    { platform: 'HoneyBook', best: 'All-in-one' },
    { platform: 'Dubsado', best: 'Customizable' },
    { platform: 'Studio Ninja', best: 'Photographers' },
    { platform: '17hats', best: 'Simple workflow' },
    { platform: 'Táve', best: 'Enterprise' }
  ];

  const tips = [
    'Choose based on workflow',
    'Start with free trials',
    'Import existing contacts',
    'Set up automations early',
    'Train yourself fully',
    'Use pipeline views',
    'Regular data cleanup',
    'Integrate with calendar'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📇 CRM System</h1>
        <p className="text-gray-400 mb-8">Client relationship management</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">✨ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{f.feature}</span>
                <span className="text-gray-400">{f.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">🏢 Platforms</h2>
            {platforms.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{p.platform}</span>
                <span className="text-gray-400">{p.best}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 CRM Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}