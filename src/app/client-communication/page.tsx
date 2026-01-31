'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ClientCommunicationPage() {
  const stages = [
    { stage: 'Inquiry', action: 'Respond within 24 hours' },
    { stage: 'Consultation', action: 'Understand needs, build rapport' },
    { stage: 'Booking', action: 'Send contract and invoice' },
    { stage: 'Pre-Shoot', action: 'Confirm details, send prep guide' },
    { stage: 'Shoot Day', action: 'Be professional, communicative' },
    { stage: 'Post-Shoot', action: 'Update on timeline' },
    { stage: 'Delivery', action: 'Gallery link, thank you' },
    { stage: 'Follow-Up', action: 'Request review, referrals' }
  ];

  const templates = [
    { template: 'Inquiry Response', use: 'First contact' },
    { template: 'Booking Confirmation', use: 'After contract signed' },
    { template: 'Prep Guide', use: '1 week before shoot' },
    { template: 'Gallery Delivery', use: 'When images ready' },
    { template: 'Thank You', use: 'After delivery' }
  ];

  const tips = [
    'Be prompt and professional',
    'Use templates for efficiency',
    'Set clear expectations',
    'Over-communicate timelines',
    'End on a positive note'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">💬 Client Communication</h1>
        <p className="text-gray-400 mb-8">Build lasting client relationships</p>

        <h2 className="text-2xl font-bold mb-4">📊 Communication Stages</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stages.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{s.stage}</h3>
              <p className="text-sm text-gray-400">{s.action}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📧 Email Templates</h2>
            {templates.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.template}</span>
                <span className="text-gray-400">{t.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Communication Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}