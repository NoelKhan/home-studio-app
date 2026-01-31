'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function HolidayPhotographyPage() {
  const holidays = [
    { holiday: 'Christmas', focus: 'Lights, decorations' },
    { holiday: 'Halloween', focus: 'Costumes, spooky' },
    { holiday: 'Easter', focus: 'Spring themes' },
    { holiday: 'July 4th', focus: 'Fireworks' },
    { holiday: 'Diwali', focus: 'Festival of lights' }
  ];

  const settings = [
    { setting: 'Christmas lights', value: 'f/2.8, ISO 800-1600' },
    { setting: 'Fireworks', value: 'f/11, 2-4 sec, ISO 100' },
    { setting: 'Indoor gatherings', value: 'f/2.8, ISO 1600+' },
    { setting: 'Outdoor events', value: 'f/4-5.6, ISO 400' },
    { setting: 'Candlelight', value: 'f/2, ISO 1600+' }
  ];

  const tips = [
    'Capture traditions',
    'Candid family moments',
    'Decorations as backdrop',
    'Low light skills needed',
    'Plan fireworks setup',
    'Document preparations',
    'Kids excitement',
    'Create annual traditions'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎄 Holiday Photography</h1>
        <p className="text-gray-400 mb-8">Capturing celebrations</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-red-400">🎉 Holidays</h2>
            {holidays.map((h, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-red-400">{h.holiday}</span>
                <span className="text-gray-500">{h.focus}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📷 Settings</h2>
            {settings.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{s.setting}</span>
                <span className="text-gray-500">{s.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-red-900/50 to-green-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Holiday Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-red-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}