'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function NetworkingTipsPage() {
  const opportunities = [
    { where: 'Local meetups', how: 'Regular attendance' },
    { where: 'Online groups', how: 'Active participation' },
    { where: 'Workshops', how: 'Connect with peers' },
    { where: 'Styled shoots', how: 'Collaborate' },
    { where: 'Vendor events', how: 'Build relationships' }
  ];

  const benefits = [
    { benefit: 'Referrals', value: 'New clients' },
    { benefit: 'Collaboration', value: 'Creative projects' },
    { benefit: 'Learning', value: 'Shared knowledge' },
    { benefit: 'Support', value: 'Community' },
    { benefit: 'Opportunities', value: 'Second shooting' }
  ];

  const tips = [
    'Be genuine',
    'Give before taking',
    'Follow up quickly',
    'Stay in touch',
    'Offer value',
    'Be professional',
    'Refer others',
    'Build long-term relationships'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🤝 Networking Tips</h1>
        <p className="text-gray-400 mb-8">Build your community</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-cyan-400">📍 Opportunities</h2>
            {opportunities.map((o, i) => (
              <div key={i} className="mb-2">
                <span className="text-cyan-400">{o.where}</span>
                <p className="text-xs text-gray-400">{o.how}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">✅ Benefits</h2>
            {benefits.map((b, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-green-400">{b.benefit}</span>
                <span className="text-gray-400">{b.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-cyan-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Networking Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-cyan-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}