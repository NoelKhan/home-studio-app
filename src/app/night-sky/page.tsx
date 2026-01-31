'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function NightSkyPage() {
  const subjects = [
    { subject: 'Stars (Points)', shutter: '500 / focal length', aperture: 'Widest (f/1.4-2.8)', iso: '1600-6400' },
    { subject: 'Star Trails', shutter: '30min - 4 hours', aperture: 'f/4-5.6', iso: '400-800' },
    { subject: 'Milky Way', shutter: '15-25 seconds', aperture: 'f/1.4-2.8', iso: '3200-6400' },
    { subject: 'Moon (Detail)', shutter: '1/125 - 1/250', aperture: 'f/8-11', iso: '100-400' },
    { subject: 'Moon (Landscape)', shutter: '1-30 seconds', aperture: 'f/4-8', iso: '400-1600' },
    { subject: 'Aurora', shutter: '5-25 seconds', aperture: 'f/2.8', iso: '1600-3200' }
  ];

  const rule500 = [
    { focal: '14mm', maxExposure: '35 sec' },
    { focal: '18mm', maxExposure: '27 sec' },
    { focal: '24mm', maxExposure: '20 sec' },
    { focal: '35mm', maxExposure: '14 sec' },
    { focal: '50mm', maxExposure: '10 sec' }
  ];

  const essentialGear = [
    { item: 'Fast Wide Lens', spec: 'f/1.4-2.8, 14-24mm', why: 'Gather more light, capture more sky' },
    { item: 'Sturdy Tripod', spec: 'Carbon fiber preferred', why: 'Zero movement during long exposures' },
    { item: 'Remote/Intervalometer', spec: 'Wired or wireless', why: 'No camera shake, timed sequences' },
    { item: 'Headlamp (Red)', spec: 'Red light mode', why: 'See gear without ruining night vision' },
    { item: 'Star Tracker', spec: 'Optional', why: 'Longer exposures without star trails' },
    { item: 'Lens Heater', spec: 'USB or battery', why: 'Prevents dew/frost on lens' }
  ];

  const planning = [
    { factor: 'Moon Phase', ideal: 'New moon +/- 5 days', why: 'Darkest skies for stars/Milky Way' },
    { factor: 'Light Pollution', ideal: 'Bortle 4 or lower', why: 'Use lightpollutionmap.info' },
    { factor: 'Weather', ideal: 'Clear, low humidity', why: 'No clouds, less atmospheric haze' },
    { factor: 'Milky Way Season', ideal: 'Feb-Oct (Northern)', why: 'Galactic core visible' },
    { factor: 'Time', ideal: 'Astronomical twilight+', why: '90 min after sunset minimum' }
  ];

  const focusTips = [
    'Use Live View at 10x on bright star',
    'Focus to infinity, then back slightly',
    'Use focus peaking if available',
    'Tape focus ring once set',
    'Check focus periodically (temperature drift)',
    'Hyperfocal distance for foreground + stars'
  ];

  const postProcessing = [
    'Shoot RAW for maximum data',
    'Reduce noise with stacking (multiple exposures)',
    'Increase contrast, reduce light pollution',
    'Selective adjustments for sky vs foreground',
    'Dedicated software: Sequator, Starry Landscape Stacker',
    'Subtle is better - avoid over-processing'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌌 Night Sky Photography</h1>
        <p className="text-gray-400 mb-8">Capture stars, Milky Way, and celestial wonders</p>

        <h2 className="text-2xl font-bold mb-4">⚙️ Settings by Subject</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          <div className="grid grid-cols-4 gap-4 p-4 bg-gray-700 font-semibold text-sm">
            <div>Subject</div><div>Shutter</div><div>Aperture</div><div>ISO</div>
          </div>
          {subjects.map((row, i) => (
            <div key={i} className="grid grid-cols-4 gap-4 p-4 border-t border-gray-700 text-sm">
              <div className="text-blue-400">{row.subject}</div>
              <div className="text-green-400">{row.shutter}</div>
              <div className="text-yellow-400">{row.aperture}</div>
              <div className="text-purple-400">{row.iso}</div>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">📐 500 Rule (Max Exposure)</h2>
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <p className="text-gray-400 mb-4">500 divided by focal length = max seconds before star trails (APS-C use 300)</p>
          <div className="flex flex-wrap gap-4">
            {rule500.map((r, i) => (
              <div key={i} className="bg-gray-700 rounded-lg px-4 py-2 text-center">
                <div className="text-sm text-gray-400">{r.focal}</div>
                <div className="text-lg text-green-400">{r.maxExposure}</div>
              </div>
            ))}
          </div>
        </div>

        <h2 className="text-2xl font-bold mb-4">🎒 Essential Gear</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {essentialGear.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400">{item.item}</h3>
              <p className="text-sm text-yellow-400">{item.spec}</p>
              <p className="text-sm text-gray-400">{item.why}</p>
            </div>
          ))}
        </div>

        <h2 className="text-2xl font-bold mb-4">📅 Planning Your Shoot</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {planning.map((row, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-semibold w-36">{row.factor}</div>
              <div className="text-green-400 w-40">{row.ideal}</div>
              <div className="text-gray-400 text-sm flex-1">{row.why}</div>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🎯 Focus Tips</h2>
            {focusTips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-purple-400">•</span>{t}</div>)}
          </div>
          <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💻 Post-Processing</h2>
            {postProcessing.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}