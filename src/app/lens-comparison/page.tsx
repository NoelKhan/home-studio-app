'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

export default function LensComparisonPage() {
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const lenses = [
    {
      id: 'kit-18-55',
      name: 'Canon EF-S 18-55mm f/3.5-5.6 IS II',
      type: 'Zoom',
      price: '~$100 (kit)',
      mount: 'EF-S',
      focalLength: '18-55mm',
      effectiveFL: '29-88mm',
      aperture: 'f/3.5-5.6',
      minFocus: '0.25m',
      weight: '200g',
      filter: '58mm',
      stabilization: 'Yes (IS)',
      pros: ['Affordable', 'Lightweight', 'Image stabilization', 'Good starter lens'],
      cons: ['Slow variable aperture', 'Soft at edges wide open', 'Plastic build'],
      bestFor: 'General purpose, travel, learning',
      rating: 3.5
    },
    {
      id: 'nifty-fifty',
      name: 'Canon EF 50mm f/1.8 STM',
      type: 'Prime',
      price: '~$125',
      mount: 'EF',
      focalLength: '50mm',
      effectiveFL: '80mm',
      aperture: 'f/1.8',
      minFocus: '0.35m',
      weight: '159g',
      filter: '49mm',
      stabilization: 'No',
      pros: ['Excellent value', 'Sharp', 'Great bokeh', 'Fast f/1.8', 'Lightweight'],
      cons: ['No IS', 'Plastic mount', 'Tight on crop sensor'],
      bestFor: 'Portraits, low light, bokeh, learning',
      rating: 4.5
    },
    {
      id: '55-250',
      name: 'Canon EF-S 55-250mm f/4-5.6 IS STM',
      type: 'Zoom',
      price: '~$200',
      mount: 'EF-S',
      focalLength: '55-250mm',
      effectiveFL: '88-400mm',
      aperture: 'f/4-5.6',
      minFocus: '0.85m',
      weight: '375g',
      filter: '58mm',
      stabilization: 'Yes (IS)',
      pros: ['Great reach', 'Image stabilization', 'Affordable telephoto', 'Sharp STM version'],
      cons: ['Slow aperture', 'Not weather sealed', 'Needs good light'],
      bestFor: 'Wildlife, sports, travel',
      rating: 4
    },
    {
      id: '10-18',
      name: 'Canon EF-S 10-18mm f/4.5-5.6 IS STM',
      type: 'Zoom',
      price: '~$280',
      mount: 'EF-S',
      focalLength: '10-18mm',
      effectiveFL: '16-29mm',
      aperture: 'f/4.5-5.6',
      minFocus: '0.22m',
      weight: '240g',
      filter: '67mm',
      stabilization: 'Yes (IS)',
      pros: ['Ultra-wide angle', 'Image stabilization', 'Lightweight', 'Good value'],
      cons: ['Slow aperture', 'Soft corners', 'Distortion'],
      bestFor: 'Landscapes, architecture, interiors, vlogging',
      rating: 4
    },
    {
      id: '24mm-stm',
      name: 'Canon EF-S 24mm f/2.8 STM',
      type: 'Prime',
      price: '~$150',
      mount: 'EF-S',
      focalLength: '24mm',
      effectiveFL: '38mm',
      aperture: 'f/2.8',
      minFocus: '0.16m',
      weight: '125g',
      filter: '52mm',
      stabilization: 'No',
      pros: ['Pancake design', 'Extremely light', 'Good for video', 'Close focus'],
      cons: ['Not super fast', 'No IS', 'EF-S only'],
      bestFor: 'Street, everyday carry, video',
      rating: 4
    },
    {
      id: 'sigma-30',
      name: 'Sigma 30mm f/1.4 DC HSM Art',
      type: 'Prime',
      price: '~$400',
      mount: 'EF',
      focalLength: '30mm',
      effectiveFL: '48mm',
      aperture: 'f/1.4',
      minFocus: '0.30m',
      weight: '435g',
      filter: '62mm',
      stabilization: 'No',
      pros: ['Excellent sharpness', 'Beautiful bokeh', 'Fast f/1.4', 'Art line quality'],
      cons: ['No IS', 'Heavier', 'Pricier'],
      bestFor: 'Portraits, low light, general purpose',
      rating: 4.5
    },
    {
      id: 'tamron-17-50',
      name: 'Tamron SP AF 17-50mm f/2.8 XR Di II VC',
      type: 'Zoom',
      price: '~$350',
      mount: 'EF',
      focalLength: '17-50mm',
      effectiveFL: '27-80mm',
      aperture: 'f/2.8',
      minFocus: '0.29m',
      weight: '570g',
      filter: '72mm',
      stabilization: 'Yes (VC)',
      pros: ['Constant f/2.8', 'Stabilization', 'Sharp', 'Great value'],
      cons: ['Heavier', 'Third party', 'Slower AF'],
      bestFor: 'Events, portraits, low light, all-purpose',
      rating: 4.5
    },
    {
      id: 'yongnuo-35',
      name: 'Yongnuo 35mm f/2',
      type: 'Prime',
      price: '~$80',
      mount: 'EF',
      focalLength: '35mm',
      effectiveFL: '56mm',
      aperture: 'f/2',
      minFocus: '0.25m',
      weight: '155g',
      filter: '52mm',
      stabilization: 'No',
      pros: ['Extremely affordable', 'Sharp center', 'Light weight', 'Good for video'],
      cons: ['Soft corners', 'Inconsistent AF', 'Build quality'],
      bestFor: 'Budget portrait, learning, backup',
      rating: 3.5
    }
  ];

  const toggleCompare = (id: string) => {
    if (compareIds.includes(id)) {
      setCompareIds(compareIds.filter(i => i !== id));
    } else if (compareIds.length < 3) {
      setCompareIds([...compareIds, id]);
    }
  };

  const compareLenses = lenses.filter(l => compareIds.includes(l.id));

  const renderStars = (rating: number) => {
    return '★'.repeat(Math.floor(rating)) + (rating % 1 >= 0.5 ? '½' : '') + '☆'.repeat(5 - Math.ceil(rating));
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">Lens Comparison</h1>
        <p className="text-gray-400 mb-8">Compare popular lenses compatible with Canon 550D</p>

        {/* Compare Section */}
        {compareIds.length > 0 && (
          <div className="bg-gray-800 rounded-lg p-6 mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold">Side-by-Side Comparison</h2>
              <button
                onClick={() => setCompareIds([])}
                className="text-red-400 hover:text-red-300 text-sm"
              >
                Clear All
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-700">
                    <th className="text-left py-2 px-3">Spec</th>
                    {compareLenses.map(l => (
                      <th key={l.id} className="text-left py-2 px-3">{l.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-700/50">
                    <td className="py-2 px-3 text-gray-400">Price</td>
                    {compareLenses.map(l => <td key={l.id} className="py-2 px-3 text-green-400">{l.price}</td>)}
                  </tr>
                  <tr className="border-b border-gray-700/50">
                    <td className="py-2 px-3 text-gray-400">Type</td>
                    {compareLenses.map(l => <td key={l.id} className="py-2 px-3">{l.type}</td>)}
                  </tr>
                  <tr className="border-b border-gray-700/50">
                    <td className="py-2 px-3 text-gray-400">Focal Length</td>
                    {compareLenses.map(l => <td key={l.id} className="py-2 px-3">{l.focalLength}</td>)}
                  </tr>
                  <tr className="border-b border-gray-700/50">
                    <td className="py-2 px-3 text-gray-400">Effective (APS-C)</td>
                    {compareLenses.map(l => <td key={l.id} className="py-2 px-3">{l.effectiveFL}</td>)}
                  </tr>
                  <tr className="border-b border-gray-700/50">
                    <td className="py-2 px-3 text-gray-400">Max Aperture</td>
                    {compareLenses.map(l => <td key={l.id} className="py-2 px-3 font-bold">{l.aperture}</td>)}
                  </tr>
                  <tr className="border-b border-gray-700/50">
                    <td className="py-2 px-3 text-gray-400">Stabilization</td>
                    {compareLenses.map(l => (
                      <td key={l.id} className={`py-2 px-3 ${l.stabilization === 'Yes (IS)' || l.stabilization === 'Yes (VC)' ? 'text-green-400' : 'text-red-400'}`}>
                        {l.stabilization}
                      </td>
                    ))}
                  </tr>
                  <tr className="border-b border-gray-700/50">
                    <td className="py-2 px-3 text-gray-400">Weight</td>
                    {compareLenses.map(l => <td key={l.id} className="py-2 px-3">{l.weight}</td>)}
                  </tr>
                  <tr className="border-b border-gray-700/50">
                    <td className="py-2 px-3 text-gray-400">Filter Size</td>
                    {compareLenses.map(l => <td key={l.id} className="py-2 px-3">{l.filter}</td>)}
                  </tr>
                  <tr>
                    <td className="py-2 px-3 text-gray-400">Rating</td>
                    {compareLenses.map(l => <td key={l.id} className="py-2 px-3 text-yellow-400">{renderStars(l.rating)}</td>)}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Lens Cards */}
        <div className="mb-4 text-sm text-gray-400">
          Select up to 3 lenses to compare ({compareIds.length}/3 selected)
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {lenses.map(lens => (
            <div 
              key={lens.id} 
              className={`bg-gray-800 rounded-lg p-5 ${
                compareIds.includes(lens.id) ? 'ring-2 ring-yellow-400' : ''
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold">{lens.name}</h3>
                  <div className="text-sm text-gray-400">{lens.type} • {lens.mount}</div>
                </div>
                <button
                  onClick={() => toggleCompare(lens.id)}
                  className={`px-3 py-1 rounded text-sm ${
                    compareIds.includes(lens.id)
                      ? 'bg-yellow-600'
                      : 'bg-gray-700 hover:bg-gray-600'
                  }`}
                >
                  {compareIds.includes(lens.id) ? '✓ Selected' : 'Compare'}
                </button>
              </div>

              <div className="text-2xl font-bold text-green-400 mb-3">{lens.price}</div>
              
              <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                <div className="bg-gray-700/50 rounded p-2">
                  <div className="text-gray-400 text-xs">Focal</div>
                  <div>{lens.focalLength}</div>
                </div>
                <div className="bg-gray-700/50 rounded p-2">
                  <div className="text-gray-400 text-xs">Aperture</div>
                  <div className="font-bold">{lens.aperture}</div>
                </div>
                <div className="bg-gray-700/50 rounded p-2">
                  <div className="text-gray-400 text-xs">IS/VC</div>
                  <div className={lens.stabilization.includes('Yes') ? 'text-green-400' : 'text-gray-500'}>
                    {lens.stabilization}
                  </div>
                </div>
                <div className="bg-gray-700/50 rounded p-2">
                  <div className="text-gray-400 text-xs">Weight</div>
                  <div>{lens.weight}</div>
                </div>
              </div>

              <div className="text-yellow-400 text-sm mb-3">{renderStars(lens.rating)}</div>

              <div className="text-sm">
                <div className="text-green-400 mb-1">✓ {lens.pros.slice(0, 3).join(' • ')}</div>
                <div className="text-red-400 mb-2">✗ {lens.cons.slice(0, 2).join(' • ')}</div>
                <div className="text-blue-400">Best for: {lens.bestFor}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Recommendations */}
        <div className="mt-8 grid md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-green-900/30 to-teal-900/30 rounded-lg p-5">
            <h3 className="font-bold text-green-400 mb-3">💰 Best Budget</h3>
            <div className="font-bold">Canon 50mm f/1.8 STM</div>
            <p className="text-sm text-gray-400">Incredible value. Every photographer should own one.</p>
          </div>
          <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-lg p-5">
            <h3 className="font-bold text-purple-400 mb-3">👤 Best Portrait</h3>
            <div className="font-bold">Sigma 30mm f/1.4 Art</div>
            <p className="text-sm text-gray-400">Excellent sharpness and bokeh for portraits.</p>
          </div>
          <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 rounded-lg p-5">
            <h3 className="font-bold text-blue-400 mb-3">🎒 Best All-Around</h3>
            <div className="font-bold">Tamron 17-50mm f/2.8 VC</div>
            <p className="text-sm text-gray-400">Constant f/2.8 with IS. Great for everything.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
