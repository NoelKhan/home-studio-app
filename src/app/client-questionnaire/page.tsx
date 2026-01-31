'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function ClientQuestionnairePage() {
  const questions = [
    { category: 'Basic', examples: 'Names, dates, contact info' },
    { category: 'Vision', examples: 'Style preferences, mood' },
    { category: 'Logistics', examples: 'Location, time, participants' },
    { category: 'Technical', examples: 'Deliverables needed' },
    { category: 'Personal', examples: 'Story, special requests' }
  ];

  const sessionTypes = [
    { type: 'Portrait', focus: 'Style, wardrobe, vibe' },
    { type: 'Wedding', focus: 'Timeline, key people, must-haves' },
    { type: 'Family', focus: 'Kids ages, pets, dynamics' },
    { type: 'Commercial', focus: 'Brand guidelines, usage' },
    { type: 'Event', focus: 'Schedule, key moments' }
  ];

  const tips = [
    'Send after booking',
    'Keep it concise',
    'Use dropdowns when possible',
    'Allow text for specifics',
    'Make essential fields required',
    'Review before the session',
    'Save responses for reference',
    'Use form automation tools'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📝 Client Questionnaire</h1>
        <p className="text-gray-400 mb-8">Gather essential session information</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">❓ Question Categories</h2>
            {questions.map((q, i) => (
              <div key={i} className="mb-2">
                <span className="text-orange-400 font-semibold">{q.category}</span>
                <p className="text-xs text-gray-400">{q.examples}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-purple-400">📸 By Session Type</h2>
            {sessionTypes.map((s, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-purple-400">{s.type}</span>
                <span className="text-gray-400">{s.focus}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Questionnaire Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}