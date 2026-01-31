'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function CameraInsurancePage() {
  const types = [
    { type: 'Homeowners rider', cost: '$50-100/yr', covers: 'Basic theft' },
    { type: 'Specialty policy', cost: '$150-300/yr', covers: 'Full coverage' },
    { type: 'Professional', cost: '$300-500/yr', covers: 'Business use' },
    { type: 'Rental coverage', cost: 'Per day', covers: 'Rented gear' }
  ];

  const providers = [
    { provider: 'TCP (Hill & Usher)', specialty: 'Photo gear' },
    { provider: 'PackagePlus', specialty: 'Pro equipment' },
    { provider: 'Athos Insurance', specialty: 'Cameras' },
    { provider: 'State Farm', specialty: 'Riders' }
  ];

  const tips = [
    'Document all serial numbers',
    'Keep purchase receipts',
    'Photograph your gear',
    'Update policy annually',
    'Review deductibles',
    'Check worldwide coverage',
    'Verify rental coverage',
    'Consider replacement value'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🛡️ Camera Insurance</h1>
        <p className="text-gray-400 mb-8">Protect your investment</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">📋 Insurance Types</h2>
            {types.map((t, i) => (
              <div key={i} className="text-sm mb-2">
                <div className="flex justify-between">
                  <span className="text-green-400">{t.type}</span>
                  <span className="text-gray-400">{t.cost}</span>
                </div>
                <div className="text-gray-500 text-xs">{t.covers}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-emerald-400">🏢 Providers</h2>
            {providers.map((p, i) => (
              <div key={i} className="flex justify-between text-sm mb-2">
                <span className="text-emerald-400">{p.provider}</span>
                <span className="text-gray-400">{p.specialty}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-emerald-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Insurance Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}