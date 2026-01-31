'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function EmailTemplatesPage() {
  const templates = [
    { template: 'Inquiry Response', when: 'Within 24 hrs' },
    { template: 'Quote/Proposal', when: 'With inquiry response' },
    { template: 'Booking Confirmation', when: 'After payment' },
    { template: 'Session Reminder', when: '48 hrs before' },
    { template: 'Delivery Notice', when: 'Gallery ready' },
    { template: 'Thank You', when: 'After delivery' }
  ];

  const elements = [
    { element: 'Subject Line', purpose: 'Get opened' },
    { element: 'Greeting', purpose: 'Personal touch' },
    { element: 'Main Content', purpose: 'Key info' },
    { element: 'CTA', purpose: 'Next step' },
    { element: 'Signature', purpose: 'Brand/contact' }
  ];

  const tips = [
    'Keep subject lines clear',
    'Personalize with name',
    'Be concise but warm',
    'Include clear next steps',
    'Proofread before sending',
    'Use consistent branding',
    'Set up automations',
    'Track open rates'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📧 Email Templates</h1>
        <p className="text-gray-400 mb-8">Client communication templates</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">📋 Templates Needed</h2>
            {templates.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.template}</span>
                <span className="text-gray-400">{t.when}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">🔧 Key Elements</h2>
            {elements.map((e, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{e.element}</span>
                <span className="text-gray-400">{e.purpose}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Email Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}