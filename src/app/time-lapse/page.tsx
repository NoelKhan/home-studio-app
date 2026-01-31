'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function TimeLapsePage() {
  const subjects = [
    { subject: 'Clouds/Weather', interval: '1-5 sec', duration: '30min - 2hrs', fps: '24-30', notes: 'Classic, always interesting' },
    { subject: 'Sunrise/Sunset', interval: '2-5 sec', duration: '1-2 hrs', fps: '24-30', notes: 'Ramping exposure needed' },
    { subject: 'Stars/Milky Way', interval: '20-30 sec', duration: '2-4 hrs', fps: '24', notes: 'Holy grail: day to night' },
    { subject: 'City Traffic', interval: '1-2 sec', duration: '30min - 1hr', fps: '24-30', notes: 'Light trails at night' },
    { subject: 'Flowers Blooming', interval: '1-5 min', duration: '6-48 hrs', fps: '24', notes: 'Controlled indoor setup' },
    { subject: 'Construction', interval: '1-15 min', duration: 'Weeks-months', fps: '24', notes: 'Weatherproof camera needed' }
  ];

  const calculations = [
    { label: 'Clip Duration', formula: '(Total shots ÷ FPS) = seconds of video' },
    { label: 'Shots Needed', formula: '(Desired seconds × FPS) = shots needed' },
    { label: 'Shooting Time', formula: '(Shots needed × interval) = total time' },
    { label: 'Storage', formula: '(Shots × file size MB) = total GB' }
  ];

  const equipmentNeeded = [
    { item: 'Intervalometer', desc: 'Built-in or external timer', essential: true },
    { item: 'Sturdy Tripod', desc: 'Zero movement between shots', essential: true },
    { item: 'Large Memory Card', desc: '64GB+ for long sequences', essential: true },
    { item: 'Extra Batteries', desc: 'Or AC adapter for long shoots', essential: true },
    { item: 'ND Filters', desc: 'Maintain shutter speed in daylight', essential: false },
    { item: 'Motion Control', desc: 'Slider, pan/tilt head', essential: false }
  ];

  const cameraSettings = [
    { setting: 'Mode', value: 'Manual (mostly)', reason: 'Consistent exposure between frames' },
    { setting: 'Aperture', value: 'f/8 - f/11', reason: 'Sharp, avoid aperture flicker' },
    { setting: 'Shutter', value: '2× interval or longer', reason: 'Motion blur for smoothness' },
    { setting: 'ISO', value: 'Fixed (Auto for holy grail)', reason: 'Consistent or ramped' },
    { setting: 'Focus', value: 'Manual, tape down', reason: 'Prevent focus hunting' },
    { setting: 'White Balance', value: 'Fixed (not Auto)', reason: 'Consistent color' },
    { setting: 'Image Review', value: 'Off', reason: 'Saves battery' }
  ];

  const flickerPrevention = [
    'Use manual mode with fixed aperture',
    'Some apertures flicker more (lens dependent)',
    'Electronic shutter eliminates mechanical variance',
    'Deflicker in post using LRTimelapse or similar',
    'Shoot slightly overexposed, adjust in post'
  ];

  const holyGrailTips = [
    '"Holy Grail" = Day-to-night or night-to-day transition',
    'Requires exposure ramping as light changes',
    'Options: Aperture priority with manual ISO, or dedicated app',
    'LRTimelapse + Lightroom is gold standard workflow',
    'qDSLRDashboard can automate camera settings',
    'Plan transition during golden/blue hour'
  ];

  const postProcessing = [
    { step: 'Import all frames to Lightroom', tool: 'LR + LRTimelapse' },
    { step: 'Develop keyframes (first, last, transitions)', tool: 'Lightroom' },
    { step: 'Auto-transition settings between keyframes', tool: 'LRTimelapse' },
    { step: 'Deflicker the sequence', tool: 'LRTimelapse' },
    { step: 'Export as JPEG sequence', tool: 'Lightroom' },
    { step: 'Import to video editor, render', tool: 'Premiere, DaVinci' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">⏱️ Time-Lapse Photography</h1>
        <p className="text-gray-400 mb-8">Compress time into mesmerizing sequences</p>

        {/* Subjects Table */}
        <h2 className="text-2xl font-bold mb-4">🎬 Subject Guide</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          <div className="grid grid-cols-5 gap-4 p-4 bg-gray-700 font-semibold text-sm">
            <div>Subject</div><div>Interval</div><div>Duration</div><div>FPS</div><div>Notes</div>
          </div>
          {subjects.map((row, i) => (
            <div key={i} className="grid grid-cols-5 gap-4 p-4 border-t border-gray-700 text-sm">
              <div className="text-blue-400">{row.subject}</div>
              <div>{row.interval}</div>
              <div>{row.duration}</div>
              <div>{row.fps}</div>
              <div className="text-gray-400">{row.notes}</div>
            </div>
          ))}
        </div>

        {/* Calculations */}
        <h2 className="text-2xl font-bold mb-4">🧮 Calculations</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {calculations.map((c, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-green-400">{c.label}</h3>
              <p className="text-sm text-gray-400 font-mono">{c.formula}</p>
            </div>
          ))}
        </div>

        {/* Equipment */}
        <h2 className="text-2xl font-bold mb-4">🛠️ Equipment</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {equipmentNeeded.map((e, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4 flex items-start gap-3">
              <span className={e.essential ? 'text-green-400' : 'text-yellow-400'}>{e.essential ? '✓' : '○'}</span>
              <div><h3 className="font-semibold">{e.item}</h3><p className="text-sm text-gray-400">{e.desc}</p></div>
            </div>
          ))}
        </div>

        {/* Camera Settings */}
        <h2 className="text-2xl font-bold mb-4">⚙️ Camera Settings</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {cameraSettings.map((row, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-semibold w-28">{row.setting}</div>
              <div className="text-green-400 w-44">{row.value}</div>
              <div className="text-gray-400 text-sm flex-1">{row.reason}</div>
            </div>
          ))}
        </div>

        {/* Flicker & Holy Grail */}
        <div className="grid sm:grid-cols-2 gap-6 mb-8">
          <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">⚠️ Flicker Prevention</h2>
            {flickerPrevention.map((f, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-red-400">•</span>{f}</div>)}
          </div>
          <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">🏆 Holy Grail Tips</h2>
            {holyGrailTips.map((h, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-purple-400">•</span>{h}</div>)}
          </div>
        </div>

        {/* Post Processing */}
        <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💻 Post-Processing Workflow</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {postProcessing.map((p, i) => (
              <div key={i} className="bg-gray-800/50 rounded-lg p-3">
                <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-xs font-bold mb-2">{i + 1}</div>
                <p className="text-sm">{p.step}</p>
                <p className="text-xs text-blue-400">{p.tool}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}