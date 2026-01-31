'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TravelPlanningPage() {
  const research = [
    { item: 'Best photo spots', source: '500px, Instagram, blogs' },
    { item: 'Golden hour times', source: 'PhotoPills, TPE' },
    { item: 'Weather patterns', source: 'Historical data' },
    { item: 'Events/festivals', source: 'Local calendars' },
    { item: 'Permit requirements', source: 'Official sites' }
  ];

  const timing = [
    { factor: 'Season', consider: 'Weather, crowds, light' },
    { factor: 'Golden hours', consider: 'Sunrise/sunset times' },
    { factor: 'Local events', consider: 'Festivals, holidays' },
    { factor: 'Crowds', consider: 'Tourist seasons' },
    { factor: 'Access', consider: 'Open hours, restrictions' }
  ];

  const tips = [
    'Research locations thoroughly',
    'Build flexible itinerary',
    'Allow extra time',
    'Plan for golden hours',
    'Check weather forecasts',
    'Have backup locations',
    'Book accommodations near spots',
    'Join local photo groups'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🗺️ Travel Planning</h1>
        <p className="text-gray-400 mb-8">Photography trip preparation</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">🔍 Research</h2>
            {research.map((r, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-blue-400">{r.item}</span>
                <span className="text-gray-500">{r.source}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">⏰ Timing</h2>
            {timing.map((t, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{t.factor}</span>
                <span className="text-gray-500">{t.consider}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Planning Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}