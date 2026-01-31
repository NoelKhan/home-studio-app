'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function BusinessLegalPage() {
  const structures = [
    { type: 'Sole Proprietor', pros: 'Simple, low cost', cons: 'Personal liability' },
    { type: 'LLC', pros: 'Limited liability', cons: 'More paperwork, fees' },
    { type: 'S-Corp', pros: 'Tax benefits', cons: 'Complex, more rules' }
  ];

  const essentialDocs = [
    { doc: 'Business License', purpose: 'Legal operation' },
    { doc: 'Contract Template', purpose: 'Client agreements' },
    { doc: 'Model Release', purpose: 'Image usage rights' },
    { doc: 'Invoice Template', purpose: 'Professional billing' },
    { doc: 'Privacy Policy', purpose: 'Data protection' }
  ];

  const tips = [
    'Always use written contracts',
    'Get liability insurance',
    'Register your business properly',
    'Protect your intellectual property',
    'Understand local permit requirements',
    'Consult a lawyer for complex situations'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⚖️ Business Legal</h1>
        <p className="text-gray-400 mb-8">Legal foundations for your business</p>

        <h2 className="text-2xl font-bold mb-4">🏢 Business Structures</h2>
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {structures.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{s.type}</h3>
              <p className="text-sm text-green-400">+ {s.pros}</p>
              <p className="text-xs text-red-400">- {s.cons}</p>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📄 Essential Documents</h2>
            {essentialDocs.map((d, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-cyan-400">{d.doc}</span>
                <span className="text-gray-400">{d.purpose}</span>
              </div>
            ))}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💡 Legal Tips</h2>
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}