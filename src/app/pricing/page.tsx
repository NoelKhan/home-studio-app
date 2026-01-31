'use client';

import React, { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';

interface PricingPackage {
  id: string;
  name: string;
  type: string;
  duration: string;
  images: number;
  price: number;
  includes: string[];
  popular?: boolean;
}

export default function PricingPage() {
  const [packages, setPackages] = useState<PricingPackage[]>([]);
  const [hourlyRate, setHourlyRate] = useState(75);
  const [editingCosts, setEditingCosts] = useState(5);
  const [overhead, setOverhead] = useState(20);

  useEffect(() => {
    const saved = localStorage.getItem('home-studio-pricing');
    if (saved) {
      const data = JSON.parse(saved);
      setPackages(data.packages || []);
      setHourlyRate(data.hourlyRate || 75);
      setEditingCosts(data.editingCosts || 5);
      setOverhead(data.overhead || 20);
    } else {
      // Default packages
      setPackages([
        {
          id: '1',
          name: 'Mini Session',
          type: 'portrait',
          duration: '30 min',
          images: 10,
          price: 150,
          includes: ['30 min session', '10 edited digital images', 'Online gallery', 'Print release']
        },
        {
          id: '2',
          name: 'Standard Session',
          type: 'portrait',
          duration: '1 hour',
          images: 25,
          price: 300,
          includes: ['1 hour session', '25 edited digital images', 'Online gallery', 'Print release', '1 outfit change'],
          popular: true
        },
        {
          id: '3',
          name: 'Extended Session',
          type: 'portrait',
          duration: '2 hours',
          images: 50,
          price: 500,
          includes: ['2 hour session', '50 edited digital images', 'Online gallery', 'Print release', 'Multiple outfits', '2 locations']
        }
      ]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('home-studio-pricing', JSON.stringify({
      packages, hourlyRate, editingCosts, overhead
    }));
  }, [packages, hourlyRate, editingCosts, overhead]);

  const costCalculator = {
    shootingTime: (duration: number) => duration * hourlyRate,
    editingTime: (images: number) => images * editingCosts,
    overheadCost: (base: number) => base * (overhead / 100),
    totalCost: (duration: number, images: number) => {
      const shooting = duration * hourlyRate;
      const editing = images * editingCosts;
      const base = shooting + editing;
      return base + base * (overhead / 100);
    }
  };

  const marketRates = [
    { type: 'Beginner', hourly: '$50-100', portrait: '$100-200', event: '$500-1000' },
    { type: 'Intermediate', hourly: '$100-200', portrait: '$200-400', event: '$1000-2000' },
    { type: 'Professional', hourly: '$200-400', portrait: '$400-800', event: '$2000-5000' },
    { type: 'High-End', hourly: '$400+', portrait: '$800+', event: '$5000+' },
  ];

  const pricingTips = [
    { title: 'Know Your Costs', tip: 'Calculate all expenses: gear, software, insurance, marketing, taxes' },
    { title: 'Value Your Time', tip: 'Include shooting, editing, client communication, and travel time' },
    { title: 'Research Your Market', tip: 'Check what others in your area charge for similar services' },
    { title: 'Start Where You Are', tip: 'Build portfolio first, then raise prices as skills improve' },
    { title: "Don't Undersell", tip: 'Low prices attract difficult clients and devalue the industry' },
    { title: 'Be Transparent', tip: 'Clear pricing prevents misunderstandings and builds trust' },
  ];

  const [newPackage, setNewPackage] = useState<Partial<PricingPackage>>({
    name: '',
    type: 'portrait',
    duration: '1 hour',
    images: 20,
    price: 0,
    includes: []
  });
  const [newInclude, setNewInclude] = useState('');

  const addPackage = () => {
    if (!newPackage.name) return;
    const pkg: PricingPackage = {
      id: Date.now().toString(),
      name: newPackage.name || '',
      type: newPackage.type || 'portrait',
      duration: newPackage.duration || '1 hour',
      images: newPackage.images || 20,
      price: newPackage.price || 0,
      includes: newPackage.includes || []
    };
    setPackages([...packages, pkg]);
    setNewPackage({ name: '', type: 'portrait', duration: '1 hour', images: 20, price: 0, includes: [] });
  };

  const deletePackage = (id: string) => {
    setPackages(packages.filter(p => p.id !== id));
  };

  const togglePopular = (id: string) => {
    setPackages(packages.map(p => 
      p.id === id ? { ...p, popular: !p.popular } : p
    ));
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">Pricing Guide</h1>
        <p className="text-gray-400 mb-8">Calculate costs and create pricing packages</p>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Cost Calculator */}
          <div className="md:col-span-1 space-y-6">
            <div className="bg-gray-800 rounded-lg p-6">
              <h2 className="text-lg font-bold mb-4">💰 Cost Calculator</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">
                    Hourly Rate (shooting)
                  </label>
                  <div className="flex items-center gap-2">
                    <span>$</span>
                    <input
                      type="number"
                      value={hourlyRate}
                      onChange={(e) => setHourlyRate(Number(e.target.value))}
                      className="flex-1 bg-gray-700 rounded p-2"
                    />
                    <span>/hr</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-1">
                    Editing Cost per Image
                  </label>
                  <div className="flex items-center gap-2">
                    <span>$</span>
                    <input
                      type="number"
                      value={editingCosts}
                      onChange={(e) => setEditingCosts(Number(e.target.value))}
                      className="flex-1 bg-gray-700 rounded p-2"
                    />
                    <span>/img</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-400 mb-1">
                    Overhead/Profit Margin
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={overhead}
                      onChange={(e) => setOverhead(Number(e.target.value))}
                      className="flex-1 bg-gray-700 rounded p-2"
                    />
                    <span>%</span>
                  </div>
                </div>
              </div>

              {/* Quick Calculate */}
              <div className="mt-6 pt-6 border-t border-gray-700">
                <h3 className="font-semibold mb-3">Quick Calculate</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>1hr + 15 images:</span>
                    <span className="text-green-400">${costCalculator.totalCost(1, 15).toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>2hr + 30 images:</span>
                    <span className="text-green-400">${costCalculator.totalCost(2, 30).toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>4hr + 50 images:</span>
                    <span className="text-green-400">${costCalculator.totalCost(4, 50).toFixed(0)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Market Rates */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h2 className="text-lg font-bold mb-4">📊 Market Rates</h2>
              <div className="space-y-3 text-sm">
                {marketRates.map(rate => (
                  <div key={rate.type} className="bg-gray-700 rounded p-3">
                    <div className="font-semibold text-yellow-400 mb-1">{rate.type}</div>
                    <div className="grid grid-cols-2 gap-2 text-gray-300">
                      <div>Hourly: {rate.hourly}</div>
                      <div>Portrait: {rate.portrait}</div>
                      <div className="col-span-2">Event: {rate.event}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Packages */}
          <div className="md:col-span-2 space-y-6">
            {/* Existing Packages */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h2 className="text-lg font-bold mb-4">📦 Your Packages</h2>
              
              <div className="grid md:grid-cols-3 gap-4">
                {packages.map(pkg => (
                  <div 
                    key={pkg.id}
                    className={`relative rounded-lg p-4 ${
                      pkg.popular ? 'bg-yellow-600/20 ring-2 ring-yellow-500' : 'bg-gray-700'
                    }`}
                  >
                    {pkg.popular && (
                      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-yellow-500 text-black text-xs px-2 py-1 rounded">
                        Popular
                      </div>
                    )}
                    <h3 className="font-bold text-lg mb-1">{pkg.name}</h3>
                    <div className="text-3xl font-bold text-green-400 mb-2">
                      ${pkg.price}
                    </div>
                    <div className="text-sm text-gray-400 mb-3">
                      {pkg.duration} • {pkg.images} images
                    </div>
                    <ul className="text-sm space-y-1 mb-4">
                      {pkg.includes.map((inc, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-green-400">✓</span>
                          {inc}
                        </li>
                      ))}
                    </ul>
                    <div className="flex gap-2">
                      <button
                        onClick={() => togglePopular(pkg.id)}
                        className={`text-xs px-2 py-1 rounded ${
                          pkg.popular ? 'bg-yellow-600' : 'bg-gray-600'
                        }`}
                      >
                        ⭐
                      </button>
                      <button
                        onClick={() => deletePackage(pkg.id)}
                        className="text-xs px-2 py-1 rounded bg-red-600/50 hover:bg-red-600"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Add New Package */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h2 className="text-lg font-bold mb-4">➕ Add Package</h2>
              
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <input
                  type="text"
                  placeholder="Package Name"
                  value={newPackage.name}
                  onChange={(e) => setNewPackage({...newPackage, name: e.target.value})}
                  className="bg-gray-700 rounded p-2"
                />
                <select
                  value={newPackage.type}
                  onChange={(e) => setNewPackage({...newPackage, type: e.target.value})}
                  className="bg-gray-700 rounded p-2"
                >
                  <option value="portrait">Portrait</option>
                  <option value="event">Event</option>
                  <option value="product">Product</option>
                  <option value="headshot">Headshot</option>
                </select>
                <select
                  value={newPackage.duration}
                  onChange={(e) => setNewPackage({...newPackage, duration: e.target.value})}
                  className="bg-gray-700 rounded p-2"
                >
                  <option value="30 min">30 min</option>
                  <option value="1 hour">1 hour</option>
                  <option value="2 hours">2 hours</option>
                  <option value="3 hours">3 hours</option>
                  <option value="Half day">Half day</option>
                  <option value="Full day">Full day</option>
                </select>
                <input
                  type="number"
                  placeholder="Number of Images"
                  value={newPackage.images}
                  onChange={(e) => setNewPackage({...newPackage, images: Number(e.target.value)})}
                  className="bg-gray-700 rounded p-2"
                />
                <input
                  type="number"
                  placeholder="Price ($)"
                  value={newPackage.price || ''}
                  onChange={(e) => setNewPackage({...newPackage, price: Number(e.target.value)})}
                  className="bg-gray-700 rounded p-2"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add included item..."
                    value={newInclude}
                    onChange={(e) => setNewInclude(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && newInclude) {
                        setNewPackage({
                          ...newPackage, 
                          includes: [...(newPackage.includes || []), newInclude]
                        });
                        setNewInclude('');
                      }
                    }}
                    className="flex-1 bg-gray-700 rounded p-2"
                  />
                </div>
              </div>

              {newPackage.includes && newPackage.includes.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {newPackage.includes.map((inc, i) => (
                    <span key={i} className="bg-gray-700 px-2 py-1 rounded text-sm flex items-center gap-1">
                      {inc}
                      <button
                        onClick={() => setNewPackage({
                          ...newPackage,
                          includes: newPackage.includes?.filter((_, idx) => idx !== i)
                        })}
                        className="text-red-400"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}

              <button
                onClick={addPackage}
                className="bg-yellow-600 hover:bg-yellow-500 px-4 py-2 rounded"
              >
                Add Package
              </button>
            </div>

            {/* Tips */}
            <div className="bg-gray-800 rounded-lg p-6">
              <h2 className="text-lg font-bold mb-4">💡 Pricing Tips</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {pricingTips.map((tip, i) => (
                  <div key={i} className="bg-gray-700 rounded p-3">
                    <h3 className="font-semibold text-yellow-400 mb-1">{tip.title}</h3>
                    <p className="text-sm text-gray-300">{tip.tip}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
