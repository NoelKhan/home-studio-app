'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ClientManagementPage() {
  const tools = [
    { tool: 'HoneyBook', feature: 'All-in-one CRM' },
    { tool: 'Studio Ninja', feature: 'Photo-specific' },
    { tool: 'Táve', feature: 'Workflow automation' },
    { tool: 'Dubsado', feature: 'Customizable' }
  ];

  const workflow = [
    { step: 'Inquiry', action: 'Quick response' },
    { step: 'Booking', action: 'Contract + deposit' },
    { step: 'Pre-shoot', action: 'Details + prep' },
    { step: 'Delivery', action: 'Gallery + invoice' }
  ];

  const tips = [
    'Respond within 24 hours',
    'Automate where possible',
    'Set clear expectations',
    'Document everything',
    'Follow up professionally',
    'Request reviews',
    'Stay organized',
    'Underpromise, overdeliver'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">👥 Client Management</h1>
        <p className="text-gray-400 mb-8">Build lasting relationships</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🛠️ CRM Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{t.tool}</span>
                <span className="text-gray-400">{t.feature}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">📋 Workflow</h2>
            {workflow.map((w, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{i+1}. {w.step}</span>
                <span className="text-gray-400">{w.action}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Client Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}