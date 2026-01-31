'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

export default function BokehGuidePage() {
  const [selectedTip, setSelectedTip] = useState('aperture');

  const bokehTips = [
    { id: 'aperture', title: 'Wide Aperture', icon: '🔘', tip: 'Use f/1.4-2.8 for maximum blur', detail: 'Wider aperture = larger blur circles = creamier bokeh' },
    { id: 'distance', title: 'Subject Distance', icon: '📏', tip: 'Get close to subject, far from background', detail: 'Distance ratio is key: close subject + distant background = best separation' },
    { id: 'focal', title: 'Longer Focal Length', icon: '🔭', tip: '85mm+ creates better bokeh than wide angles', detail: 'Telephoto compresses and amplifies background blur' },
    { id: 'background', title: 'Busy Backgrounds', icon: '🌿', tip: 'Lights, leaves, patterns become beautiful blur', detail: 'Points of light create circular bokeh balls' },
    { id: 'lens', title: 'Lens Quality', icon: '✨', tip: 'More aperture blades = rounder bokeh', detail: 'Fast primes (50mm f/1.8, 85mm f/1.8) excel at bokeh' }
  ];

  const bokehTypes = [
    { type: 'Smooth/Creamy', description: 'Even, buttery blur without harsh edges', achieved: 'Quality lenses, wide open, good distance ratio' },
    { type: 'Busy/Nervous', description: 'Distracting, doubled edges in blur', achieved: 'Cheaper lenses, busy backgrounds too close' },
    { type: 'Swirly', description: 'Spiral pattern in corners (vintage look)', achieved: 'Helios 44-2, Petzval lenses, some vintage glass' },
    { type: 'Cat-Eye/Lemon', description: 'Oval shapes in corners of frame', achieved: 'Fast lenses wide open, subject at edge' },
    { type: 'Bubble', description: 'Defined circular highlights', achieved: 'Point lights in background, wide aperture' }
  ];

  const bestLensesFor550D = [
    { lens: 'Canon 50mm f/1.8 STM', bokeh: '⭐⭐⭐⭐', price: '$125', notes: 'Best value bokeh lens' },
    { lens: 'Canon 85mm f/1.8 USM', bokeh: '⭐⭐⭐⭐⭐', price: '$350', notes: 'Portrait king, beautiful bokeh' },
    { lens: 'Sigma 30mm f/1.4 Art', bokeh: '⭐⭐⭐⭐⭐', price: '$400', notes: 'Exceptional for crop sensor' },
    { lens: 'Canon 50mm f/1.4 USM', bokeh: '⭐⭐⭐⭐⭐', price: '$300', notes: 'Upgrade from f/1.8, smoother' },
    { lens: 'Sigma 50mm f/1.4 Art', bokeh: '⭐⭐⭐⭐⭐', price: '$600', notes: 'Best 50mm bokeh period' }
  ];

  const practicalTips = [
    'Shoot at golden hour - warm light + bokeh = magic',
    'Use fairy lights or Christmas lights for instant bokeh balls',
    'Position subject at least 6-10 feet from background',
    'Backlighting creates beautiful rim light + bokeh combo',
    'Wet surfaces at night create amazing light reflections',
    'Shoot through foreground elements for layered bokeh'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">✨ Bokeh Guide</h1>
        <p className="text-gray-400 mb-8">Create beautiful background blur</p>

        {/* Tips Selector */}
        <div className="flex flex-wrap gap-2 mb-6">
          {bokehTips.map(tip => (
            <button key={tip.id} onClick={() => setSelectedTip(tip.id)} className={`px-4 py-2 rounded-lg transition ${selectedTip === tip.id ? 'bg-purple-600' : 'bg-gray-800 hover:bg-gray-700'}`}>
              {tip.icon} {tip.title}
            </button>
          ))}
        </div>

        {/* Selected Tip Detail */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          {bokehTips.filter(t => t.id === selectedTip).map(tip => (
            <div key={tip.id}>
              <h2 className="text-2xl font-bold mb-2">{tip.icon} {tip.title}</h2>
              <p className="text-xl text-purple-400 mb-2">{tip.tip}</p>
              <p className="text-gray-400">{tip.detail}</p>
            </div>
          ))}
        </div>

        {/* Bokeh Types */}
        <h2 className="text-2xl font-bold mb-4">🎨 Types of Bokeh</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {bokehTypes.map((type, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400 mb-2">{type.type}</h3>
              <p className="text-sm text-gray-400 mb-2">{type.description}</p>
              <p className="text-xs text-green-400">How: {type.achieved}</p>
            </div>
          ))}
        </div>

        {/* Best Lenses */}
        <h2 className="text-2xl font-bold mb-4">🔭 Best Bokeh Lenses for 550D</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {bestLensesFor550D.map((lens, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="flex-1 font-medium">{lens.lens}</div>
              <div className="text-yellow-400">{lens.bokeh}</div>
              <div className="text-green-400 w-20">{lens.price}</div>
              <div className="text-gray-400 text-sm hidden sm:block">{lens.notes}</div>
            </div>
          ))}
        </div>

        {/* Practical Tips */}
        <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 Pro Bokeh Tips</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {practicalTips.map((tip, i) => (
              <div key={i} className="flex gap-2 text-sm">
                <span className="text-purple-400">✦</span>
                {tip}
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}