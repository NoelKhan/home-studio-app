'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CorporatePhotoPage() {
  const services = [
    { service: 'Executive portraits', rate: '$200-500/person' },
    { service: 'Team headshots', rate: '$75-150/person' },
    { service: 'Event coverage', rate: '$200-400/hour' },
    { service: 'Office environment', rate: '$500-1500/day' },
    { service: 'Annual reports', rate: '$1000-5000+' }
  ];

  const workflow = [
    { step: 'Pre-production', action: 'Meeting, shot list, logistics' },
    { step: 'Setup', action: 'Lighting, backgrounds' },
    { step: 'Shooting', action: 'Efficient, professional' },
    { step: 'Post', action: 'Consistent editing' },
    { step: 'Delivery', action: 'Multiple formats, usage' }
  ];

  const tips = [
    'Professionalism matters',
    'On-time, every time',
    'Efficient workflow',
    'Consistent look',
    'Multiple background options',
    'Quick turnaround',
    'Commercial licensing clear',
    'Build ongoing relationships'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🏢 Corporate Photography</h1>
        <p className="text-gray-400 mb-8">Business photography services</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-sky-400">💰 Services & Rates</h2>
            {services.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-sky-400">{s.service}</span>
                <span className="text-gray-500">{s.rate}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📋 Workflow</h2>
            {workflow.map((w, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{w.step}</span>
                <span className="text-gray-500">{w.action}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-sky-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Corporate Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-sky-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}