'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function WeddingBusinessPage() {
  const packages = [
    { level: 'Elopement', hours: '2-4', deliverables: '50-150 images', range: '$1,500-3,000' },
    { level: 'Essential', hours: '6-8', deliverables: '300-500 images', range: '$3,000-5,000' },
    { level: 'Full coverage', hours: '10-12', deliverables: '600-800 images', range: '$5,000-8,000' },
    { level: 'Premium', hours: '12+', deliverables: '800+, album', range: '$8,000-15,000' }
  ];

  const workflow = [
    { phase: 'Inquiry', action: 'Quick response, availability' },
    { phase: 'Consultation', action: 'Meet, understand vision' },
    { phase: 'Booking', action: 'Contract, 30-50% deposit' },
    { phase: 'Planning', action: 'Timeline, shot list, scout' },
    { phase: 'Day of', action: 'Execute, backup systems' },
    { phase: 'Post', action: 'Edit, deliver, album' }
  ];

  const tips = [
    'Second shooter essential',
    'Backup everything',
    'Scout locations',
    'Timeline buffer time',
    'Vendor relationships',
    'Deliver 4-8 weeks',
    'Album upsells = profit',
    'Get vendor referrals'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💒 Wedding Business</h1>
        <p className="text-gray-400 mb-8">Wedding photography guide</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-pink-400">💰 Package Ideas</h2>
            {packages.map((p, i) => (
              <div key={i} className="mb-2 text-sm">
                <div className="text-pink-400">{p.level}: {p.range}</div>
                <div className="text-gray-500">{p.hours}hrs • {p.deliverables}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-rose-400">📋 Workflow</h2>
            {workflow.map((w, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-rose-400">{w.phase}</span>
                <span className="text-gray-500">{w.action}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-pink-900/50 to-rose-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Wedding Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-pink-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}