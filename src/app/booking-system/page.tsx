'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BookingSystemPage() {
  const features = [
    { feature: 'Calendar Sync', use: 'Avoid double booking' },
    { feature: 'Availability', use: 'Show open slots' },
    { feature: 'Deposit Collection', use: 'Secure booking' },
    { feature: 'Confirmations', use: 'Auto emails' },
    { feature: 'Reminders', use: 'Reduce no-shows' }
  ];

  const tools = [
    { tool: 'Calendly', best: 'Simple scheduling' },
    { tool: 'Acuity', best: 'Flexible options' },
    { tool: 'HoneyBook', best: 'Integrated CRM' },
    { tool: 'Dubsado', best: 'Custom workflows' },
    { tool: 'Square Appointments', best: 'Free basic' }
  ];

  const tips = [
    'Buffer time between sessions',
    'Set realistic availability',
    'Require deposits to book',
    'Send reminder 24h before',
    'Include location details',
    'Link in email signature',
    'Mobile-friendly crucial',
    'Test booking flow yourself'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📅 Booking System</h1>
        <p className="text-gray-400 mb-8">Online session scheduling</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">✨ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{f.feature}</span>
                <span className="text-gray-400">{f.use}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🔧 Tools</h2>
            {tools.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{t.tool}</span>
                <span className="text-gray-400">{t.best}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Booking Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}