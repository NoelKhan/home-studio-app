'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function InterviewPrepPage() {
  const questions = [
    { question: 'Tell me about yourself', prepare: 'Story + style' },
    { question: 'Walk through this shot', prepare: 'Technical + creative' },
    { question: 'Handle difficult client?', prepare: 'Problem-solving' },
    { question: 'Why this company?', prepare: 'Research them' },
    { question: 'Your creative process?', prepare: 'Be specific' }
  ];

  const preparation = [
    { step: 'Research company', action: 'Know their work' },
    { step: 'Prepare portfolio', action: 'Relevant selection' },
    { step: 'Practice answers', action: 'Out loud' },
    { step: 'Prepare questions', action: 'Show interest' },
    { step: 'Test equipment', action: 'If demo required' }
  ];

  const tips = [
    'Know your portfolio cold',
    'Dress appropriately',
    'Arrive early',
    'Bring printed portfolio',
    'Be confident, not arrogant',
    'Show enthusiasm',
    'Ask smart questions',
    'Follow up after'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎯 Interview Prep</h1>
        <p className="text-gray-400 mb-8">Landing photography jobs</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-orange-400">❓ Common Questions</h2>
            {questions.map((q, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-orange-400">{q.question}</span>
                <span className="text-gray-500">{q.prepare}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-amber-400">📋 Preparation</h2>
            {preparation.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-amber-400">{p.step}</span>
                <span className="text-gray-500">{p.action}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-orange-900/50 to-amber-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Interview Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-orange-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}