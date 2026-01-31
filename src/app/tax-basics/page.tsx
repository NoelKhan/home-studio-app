'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TaxBasicsPage() {
  const deductions = [
    { item: 'Equipment', examples: 'Camera, lenses, lighting' },
    { item: 'Software', examples: 'Adobe, editing tools' },
    { item: 'Home Office', examples: 'Percentage of space used' },
    { item: 'Travel', examples: 'Mileage, flights, hotels' },
    { item: 'Education', examples: 'Workshops, courses' },
    { item: 'Marketing', examples: 'Website, ads, prints' }
  ];

  const records = [
    { record: 'Income', keep: 'All payments received' },
    { record: 'Expenses', keep: 'Receipts for deductions' },
    { record: 'Mileage', keep: 'Date, purpose, miles' },
    { record: 'Invoices', keep: 'All sent and paid' }
  ];

  const tips = [
    'Separate business and personal accounts',
    'Save 25-30% for taxes',
    'Make quarterly estimated payments',
    'Keep receipts digitally',
    'Track mileage consistently',
    'Consider hiring an accountant'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">📊 Tax Basics</h1>
        <p className="text-gray-400 mb-8">Understand photography business taxes</p>

        <h2 className="text-2xl font-bold mb-4">💰 Common Deductions</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {deductions.map((d, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-green-400">{d.item}</h3>
              <p className="text-sm text-gray-400">{d.examples}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📁 Records to Keep</h2>
            {records.map((r, i) => (
              <div key={i} className="mb-3">
                <span className="text-cyan-400 font-semibold">{r.record}</span>
                <p className="text-sm text-gray-400">{r.keep}</p>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Tax Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}