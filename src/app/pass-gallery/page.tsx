'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function PassGalleryPage() {
  const features = [
    { feature: 'Galleries', benefit: 'Client delivery' },
    { feature: 'Store', benefit: 'Print sales' },
    { feature: 'Contracts', benefit: 'Booking' },
    { feature: 'Invoices', benefit: 'Payments' },
    { feature: 'Questionnaires', benefit: 'Client prep' }
  ];

  const pricing = [
    { plan: 'Free', storage: '3GB', price: '$0' },
    { plan: 'Basic', storage: '1TB', price: '$12/mo' },
    { plan: 'Pro', storage: 'Unlimited', price: '$25/mo' }
  ];

  const tips = [
    'Use gallery expiration',
    'Customize download pins',
    'Set favorites limit',
    'Brand your storefront',
    'Use questionnaires',
    'Send contracts digitally',
    'Enable partial payments',
    'Track gallery activity'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎫 PASS Gallery</h1>
        <p className="text-gray-400 mb-8">Gallery and business tools</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-indigo-400">✨ Features</h2>
            {features.map((f, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-indigo-400">{f.feature}</span>
                <span className="text-gray-400">{f.benefit}</span>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">💰 Pricing</h2>
            {pricing.map((p, i) => (
              <div key={i} className="mb-2">
                <span className="text-green-400">{p.plan}: {p.price}</span>
                <p className="text-xs text-gray-400">{p.storage} storage</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-indigo-900/50 to-purple-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 PASS Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-indigo-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}