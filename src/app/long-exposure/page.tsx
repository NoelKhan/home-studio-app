'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

interface ExposureTechnique {
  id: string;
  name: string;
  icon: string;
  duration: string;
  description: string;
  settings: { setting: string; value: string }[];
  equipment: string[];
  tips: string[];
  subjects: string[];
}

export default function LongExposurePage() {
  const [selectedTechnique, setSelectedTechnique] = useState('lighttrails');
  const [exposureCalc, setExposureCalc] = useState({
    baseShutter: '1/125',
    ndStops: 10,
  });

  const techniques: ExposureTechnique[] = [
    {
      id: 'lighttrails',
      name: 'Light Trails',
      icon: '🚗',
      duration: '10-30 seconds',
      description: 'Capture moving car headlights and taillights as continuous streaks.',
      settings: [
        { setting: 'Mode', value: 'M or Tv' },
        { setting: 'Shutter', value: '15-30 seconds' },
        { setting: 'Aperture', value: 'f/8-f/16' },
        { setting: 'ISO', value: '100' },
        { setting: 'Focus', value: 'Manual, pre-focused' }
      ],
      equipment: ['Tripod', 'Remote shutter', 'ND filter (optional)'],
      tips: [
        'Scout location during day for composition',
        'Shoot during blue hour for sky color',
        'Use 2-second timer if no remote',
        'Check histogram for blown highlights'
      ],
      subjects: ['Highways', 'Bridges', 'City streets', 'Roundabouts']
    },
    {
      id: 'silkywater',
      name: 'Silky Water',
      icon: '🌊',
      duration: '1-30 seconds',
      description: 'Smooth, milky effect on waterfalls, streams, and ocean waves.',
      settings: [
        { setting: 'Mode', value: 'Av or M' },
        { setting: 'Shutter', value: '1-30 seconds' },
        { setting: 'Aperture', value: 'f/11-f/16' },
        { setting: 'ISO', value: '100' },
        { setting: 'ND Filter', value: '3-10 stops' }
      ],
      equipment: ['Tripod', 'ND filter', 'Remote shutter', 'Lens cloth'],
      tips: [
        '1-2 sec for texture, 15+ sec for smooth',
        'ND filter essential in daylight',
        'Protect lens from spray',
        'Overcast days = easier long exposures'
      ],
      subjects: ['Waterfalls', 'Rivers', 'Ocean waves', 'Fountains']
    },
    {
      id: 'startrails',
      name: 'Star Trails',
      icon: '⭐',
      duration: '30 min - 4 hours',
      description: 'Circular patterns showing Earth&apos;s rotation through star movement.',
      settings: [
        { setting: 'Mode', value: 'M (Bulb)' },
        { setting: 'Shutter', value: '30 min - 4 hrs' },
        { setting: 'Aperture', value: 'f/2.8-f/4' },
        { setting: 'ISO', value: '400-800' },
        { setting: 'Focus', value: 'Manual on bright star' }
      ],
      equipment: ['Sturdy tripod', 'Intervalometer', 'Spare batteries', 'Lens warmer'],
      tips: [
        'Point camera at North Star for circles',
        'Stack 30-sec exposures to reduce noise',
        'Check for dew on lens periodically',
        'New moon nights are best'
      ],
      subjects: ['North/South celestial pole', 'Interesting foreground', 'Dark sky locations']
    },
    {
      id: 'clouds',
      name: 'Cloud Movement',
      icon: '☁️',
      duration: '30 sec - 5 min',
      description: 'Streaky, dramatic clouds adding motion and drama to landscapes.',
      settings: [
        { setting: 'Mode', value: 'M' },
        { setting: 'Shutter', value: '30 sec - 5 min' },
        { setting: 'Aperture', value: 'f/8-f/11' },
        { setting: 'ISO', value: '100' },
        { setting: 'ND Filter', value: '6-10 stops' }
      ],
      equipment: ['Tripod', 'Strong ND filter (10-stop)', 'Remote shutter'],
      tips: [
        'Faster moving clouds = shorter exposure',
        'Works best with scattered clouds',
        'Include static foreground for contrast',
        '10-stop ND is the workhorse filter'
      ],
      subjects: ['Landscapes', 'Seascapes', 'Architecture', 'Dramatic skies']
    },
    {
      id: 'ghosting',
      name: 'Motion Ghosting',
      icon: '👻',
      duration: '1-10 seconds',
      description: 'Capture people as ghostly blurs while surroundings stay sharp.',
      settings: [
        { setting: 'Mode', value: 'Tv or M' },
        { setting: 'Shutter', value: '1-10 seconds' },
        { setting: 'Aperture', value: 'f/8-f/16' },
        { setting: 'ISO', value: '100' },
        { setting: 'ND Filter', value: '3-6 stops in daylight' }
      ],
      equipment: ['Tripod', 'ND filter', 'Busy location'],
      tips: [
        'Crowded areas work best',
        'People must keep moving',
        'Stationary objects anchor the scene',
        'Multiple exposures can layer effects'
      ],
      subjects: ['Train stations', 'Crosswalks', 'Markets', 'Tourist spots']
    },
    {
      id: 'lightpainting',
      name: 'Light Painting',
      icon: '🔦',
      duration: '15-60 seconds',
      description: 'Draw with light sources or illuminate subjects with handheld lights.',
      settings: [
        { setting: 'Mode', value: 'M (Bulb)' },
        { setting: 'Shutter', value: '15-60+ seconds' },
        { setting: 'Aperture', value: 'f/8-f/11' },
        { setting: 'ISO', value: '100-400' },
        { setting: 'Focus', value: 'Manual, pre-focused' }
      ],
      equipment: ['Tripod', 'Various flashlights', 'Colored gels', 'Dark location'],
      tips: [
        'Practice movements before shooting',
        'Wear dark clothes to stay invisible',
        'LED flashlights work great',
        'Steel wool spinning = fire sparks (be safe!)'
      ],
      subjects: ['Dark environments', 'Abandoned buildings', 'Portraits', 'Products']
    }
  ];

  const currentTechnique = techniques.find(t => t.id === selectedTechnique) || techniques[0];

  // ND Filter Calculator
  const baseShutterSpeeds: { [key: string]: number } = {
    '1/8000': 1/8000, '1/4000': 1/4000, '1/2000': 1/2000, '1/1000': 1/1000,
    '1/500': 1/500, '1/250': 1/250, '1/125': 1/125, '1/60': 1/60,
    '1/30': 1/30, '1/15': 1/15, '1/8': 1/8, '1/4': 1/4, '1/2': 0.5, '1': 1
  };

  const calculateNDExposure = () => {
    const baseSeconds = baseShutterSpeeds[exposureCalc.baseShutter] || 1/125;
    const newSeconds = baseSeconds * Math.pow(2, exposureCalc.ndStops);
    
    if (newSeconds < 1) {
      return `1/${Math.round(1/newSeconds)} sec`;
    } else if (newSeconds < 60) {
      return `${newSeconds.toFixed(1)} sec`;
    } else {
      const minutes = Math.floor(newSeconds / 60);
      const seconds = Math.round(newSeconds % 60);
      return `${minutes}m ${seconds}s`;
    }
  };

  const canon550dBulbTips = [
    { tip: 'Bulb Mode', description: 'In M mode, scroll past 30" to reach "BULB"' },
    { tip: 'Remote Required', description: 'Use RC-6 remote or intervalometer for Bulb' },
    { tip: 'Battery Drain', description: 'Long exposures drain battery fast - bring spares' },
    { tip: 'Noise Reduction', description: 'Enable Long Exposure NR (doubles capture time)' },
    { tip: 'Mirror Lockup', description: 'C.Fn III-2 reduces vibration at start of exposure' },
    { tip: 'Live View', description: 'Focus in Live View with magnification for precision' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌙 Long Exposure Guide</h1>
        <p className="text-gray-400 mb-8">Master long exposure techniques with your Canon 550D</p>

        {/* Technique Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          {techniques.map(tech => (
            <button
              key={tech.id}
              onClick={() => setSelectedTechnique(tech.id)}
              className={`p-4 rounded-xl text-center transition-all ${
                selectedTechnique === tech.id
                  ? 'bg-blue-600 ring-2 ring-blue-400'
                  : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              <div className="text-2xl mb-1">{tech.icon}</div>
              <div className="text-xs font-medium">{tech.name}</div>
            </button>
          ))}
        </div>

        {/* Selected Technique Details */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-gray-700 flex items-center justify-center text-3xl">
              {currentTechnique.icon}
            </div>
            <div>
              <h2 className="text-2xl font-bold">{currentTechnique.name}</h2>
              <p className="text-gray-400">{currentTechnique.description}</p>
              <span className="text-sm text-blue-400">⏱️ Typical: {currentTechnique.duration}</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Camera Settings */}
            <div className="bg-gray-700/50 rounded-lg p-4">
              <h3 className="font-semibold text-blue-400 mb-3">⚙️ Camera Settings</h3>
              <div className="space-y-2">
                {currentTechnique.settings.map((s, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-gray-400">{s.setting}</span>
                    <span className="font-mono text-white">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Equipment Needed */}
            <div className="bg-gray-700/50 rounded-lg p-4">
              <h3 className="font-semibold text-green-400 mb-3">🎒 Equipment Needed</h3>
              <div className="flex flex-wrap gap-2">
                {currentTechnique.equipment.map((eq, i) => (
                  <span key={i} className="px-3 py-1 bg-green-900/50 rounded-full text-sm">
                    {eq}
                  </span>
                ))}
              </div>
            </div>

            {/* Tips */}
            <div className="bg-yellow-900/30 rounded-lg p-4">
              <h3 className="font-semibold text-yellow-400 mb-3">💡 Pro Tips</h3>
              <ul className="space-y-2 text-sm">
                {currentTechnique.tips.map((tip, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-yellow-400">•</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>

            {/* Best Subjects */}
            <div className="bg-purple-900/30 rounded-lg p-4">
              <h3 className="font-semibold text-purple-400 mb-3">📸 Best Subjects</h3>
              <div className="flex flex-wrap gap-2">
                {currentTechnique.subjects.map((subj, i) => (
                  <span key={i} className="px-3 py-1 bg-purple-900/50 rounded-full text-sm">
                    {subj}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ND Filter Calculator */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">🔢 ND Filter Calculator</h2>
          <p className="text-gray-400 text-sm mb-4">Calculate your new shutter speed when using ND filters</p>
          
          <div className="grid sm:grid-cols-3 gap-4 items-end">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Base Shutter (without ND)</label>
              <select
                value={exposureCalc.baseShutter}
                onChange={(e) => setExposureCalc({...exposureCalc, baseShutter: e.target.value})}
                className="w-full bg-gray-700 rounded-lg p-3 text-white"
              >
                {Object.keys(baseShutterSpeeds).map(speed => (
                  <option key={speed} value={speed}>{speed}</option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm text-gray-400 mb-2">ND Filter Stops</label>
              <select
                value={exposureCalc.ndStops}
                onChange={(e) => setExposureCalc({...exposureCalc, ndStops: parseInt(e.target.value)})}
                className="w-full bg-gray-700 rounded-lg p-3 text-white"
              >
                <option value={1}>ND2 (1 stop)</option>
                <option value={2}>ND4 (2 stops)</option>
                <option value={3}>ND8 (3 stops)</option>
                <option value={4}>ND16 (4 stops)</option>
                <option value={5}>ND32 (5 stops)</option>
                <option value={6}>ND64 (6 stops)</option>
                <option value={10}>ND1000 (10 stops)</option>
                <option value={15}>ND32000 (15 stops)</option>
              </select>
            </div>

            <div className="bg-green-900/50 rounded-lg p-4 text-center">
              <div className="text-sm text-green-400 mb-1">New Shutter Speed</div>
              <div className="text-2xl font-bold text-white">{calculateNDExposure()}</div>
            </div>
          </div>
        </div>

        {/* Canon 550D Bulb Mode Tips */}
        <div className="bg-gradient-to-r from-orange-900/50 to-red-900/50 rounded-xl p-6 mb-8">
          <h2 className="text-xl font-bold mb-4">📷 Canon 550D Long Exposure Tips</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {canon550dBulbTips.map((item, i) => (
              <div key={i} className="bg-gray-900/50 rounded-lg p-4">
                <h3 className="font-semibold text-orange-400 mb-1">{item.tip}</h3>
                <p className="text-sm text-gray-300">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Exposure Reference Chart */}
        <div className="bg-gray-800 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">📊 Quick Exposure Reference</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-700">
                <tr>
                  <th className="px-4 py-2 text-left">Subject</th>
                  <th className="px-4 py-2 text-left">Shutter</th>
                  <th className="px-4 py-2 text-left">Aperture</th>
                  <th className="px-4 py-2 text-left">ISO</th>
                  <th className="px-4 py-2 text-left">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                <tr><td className="px-4 py-2">Light Trails</td><td className="px-4 py-2 font-mono">15-30s</td><td className="px-4 py-2">f/11</td><td className="px-4 py-2">100</td><td className="px-4 py-2 text-gray-400">Blue hour best</td></tr>
                <tr><td className="px-4 py-2">Waterfall (texture)</td><td className="px-4 py-2 font-mono">1-2s</td><td className="px-4 py-2">f/11</td><td className="px-4 py-2">100</td><td className="px-4 py-2 text-gray-400">ND3 often needed</td></tr>
                <tr><td className="px-4 py-2">Waterfall (silky)</td><td className="px-4 py-2 font-mono">15-30s</td><td className="px-4 py-2">f/16</td><td className="px-4 py-2">100</td><td className="px-4 py-2 text-gray-400">ND10 recommended</td></tr>
                <tr><td className="px-4 py-2">Clouds</td><td className="px-4 py-2 font-mono">2-5min</td><td className="px-4 py-2">f/11</td><td className="px-4 py-2">100</td><td className="px-4 py-2 text-gray-400">ND10 essential</td></tr>
                <tr><td className="px-4 py-2">Star Points</td><td className="px-4 py-2 font-mono">15-25s</td><td className="px-4 py-2">f/2.8</td><td className="px-4 py-2">1600-3200</td><td className="px-4 py-2 text-gray-400">500 rule: 500÷18mm</td></tr>
                <tr><td className="px-4 py-2">Star Trails</td><td className="px-4 py-2 font-mono">30min+</td><td className="px-4 py-2">f/4</td><td className="px-4 py-2">400</td><td className="px-4 py-2 text-gray-400">Stack 30s frames</td></tr>
                <tr><td className="px-4 py-2">Fireworks</td><td className="px-4 py-2 font-mono">2-8s</td><td className="px-4 py-2">f/11</td><td className="px-4 py-2">100</td><td className="px-4 py-2 text-gray-400">Bulb mode best</td></tr>
                <tr><td className="px-4 py-2">Lightning</td><td className="px-4 py-2 font-mono">15-30s</td><td className="px-4 py-2">f/8</td><td className="px-4 py-2">100</td><td className="px-4 py-2 text-gray-400">Wait for strikes</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
