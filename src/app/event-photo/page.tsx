'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

interface EventType {
  id: string;
  name: string;
  icon: string;
  description: string;
  keyMoments: string[];
  settings: { setting: string; value: string }[];
  challenges: string[];
  gear: string[];
}

export default function EventPhotoPage() {
  const [selectedEvent, setSelectedEvent] = useState('wedding');

  const eventTypes: EventType[] = [
    {
      id: 'wedding',
      name: 'Weddings',
      icon: '💒',
      description: 'The most important day - no retakes, high pressure.',
      keyMoments: ['Getting ready', 'First look', 'Ceremony', 'First kiss', 'Recessional', 'Family formals', 'Couple portraits', 'Reception entrance', 'First dance', 'Cake cutting', 'Bouquet toss'],
      settings: [
        { setting: 'Mode', value: 'Aperture Priority or Manual' },
        { setting: 'Aperture', value: 'f/2.8 - f/4 (indoors), f/5.6 (groups)' },
        { setting: 'ISO', value: 'Auto 100-3200' },
        { setting: 'Flash', value: 'Bounce or off-camera' }
      ],
      challenges: ['Low church lighting', 'Fast-moving moments', 'Multiple skin tones', 'Harsh midday sun'],
      gear: ['Two camera bodies (backup!)', '24-70mm f/2.8', '70-200mm f/2.8', 'Speedlite + diffuser', 'Extra batteries & cards']
    },
    {
      id: 'corporate',
      name: 'Corporate Events',
      icon: '🏢',
      description: 'Conferences, galas, networking - professional and polished.',
      keyMoments: ['Stage/speaker shots', 'Audience reactions', 'Networking candids', 'Award presentations', 'Group photos', 'Executive headshots'],
      settings: [
        { setting: 'Mode', value: 'Aperture Priority' },
        { setting: 'Aperture', value: 'f/2.8 - f/4' },
        { setting: 'ISO', value: 'Auto 100-6400' },
        { setting: 'WB', value: 'Auto or match venue lights' }
      ],
      challenges: ['Mixed lighting (stage vs ambient)', 'Movement restrictions', 'Tight deadlines', 'Getting releases'],
      gear: ['70-200mm (for stage)', '24-70mm (networking)', 'Speedlite', 'Monopod', 'Business cards']
    },
    {
      id: 'birthday',
      name: 'Birthdays & Parties',
      icon: '🎂',
      description: 'Celebrations with energy, emotion, and cake.',
      keyMoments: ['Guest arrivals', 'Candid interactions', 'Games/activities', 'Cake moment', 'Gift opening', 'Group shots', 'Decor details'],
      settings: [
        { setting: 'Mode', value: 'Aperture Priority' },
        { setting: 'Aperture', value: 'f/2.8 - f/4' },
        { setting: 'ISO', value: 'Auto up to 3200' },
        { setting: 'Drive', value: 'Continuous (catch expressions)' }
      ],
      challenges: ['Dim indoor lighting', 'Fast-moving kids', 'Cluttered backgrounds', 'Red-eye from flash'],
      gear: ['24-70mm or 35mm prime', 'Bounce flash', 'Fast SD card', 'Extra batteries']
    },
    {
      id: 'concert',
      name: 'Concerts & Live Music',
      icon: '🎸',
      description: 'Dynamic lighting, movement, and energy.',
      keyMoments: ['Artist entrances', 'Crowd shots', 'Stage presence', 'Instrument details', 'Lighting effects', 'Crowd interaction'],
      settings: [
        { setting: 'Mode', value: 'Manual' },
        { setting: 'Aperture', value: 'f/2.8 (or wider)' },
        { setting: 'Shutter', value: '1/200 - 1/500 (freeze motion)' },
        { setting: 'ISO', value: '1600-6400+' }
      ],
      challenges: ['Rapidly changing lights', 'No flash allowed', 'Restricted access', 'Noise at high ISO'],
      gear: ['Fast primes (35mm f/1.4, 85mm f/1.8)', '70-200mm f/2.8', 'High ISO capable body', 'Ear protection']
    },
    {
      id: 'sports',
      name: 'Sports Events',
      icon: '⚽',
      description: 'Peak action, emotion, and split-second timing.',
      keyMoments: ['Action plays', 'Celebrations', 'Emotions', 'Details (equipment, uniforms)', 'Crowd reactions', 'Awards/trophies'],
      settings: [
        { setting: 'Mode', value: 'Shutter Priority or Manual' },
        { setting: 'Shutter', value: '1/500 - 1/2000+' },
        { setting: 'Focus', value: 'AI Servo (continuous)' },
        { setting: 'Drive', value: 'High-speed continuous' }
      ],
      challenges: ['Fast movement', 'Distance from action', 'Changing light conditions', 'Anticipating moments'],
      gear: ['70-200mm f/2.8 minimum', '100-400mm for distance', 'Monopod', 'Fast memory cards', 'Backup body']
    },
    {
      id: 'graduation',
      name: 'Graduations',
      icon: '🎓',
      description: 'Milestone moments with large groups and ceremonies.',
      keyMoments: ['Processional', 'Stage walk', 'Diploma handoff', 'Cap toss', 'Family portraits', 'Friend groups', 'Details (cap decorations)'],
      settings: [
        { setting: 'Mode', value: 'Aperture Priority' },
        { setting: 'Aperture', value: 'f/4 - f/5.6 (ensure sharpness)' },
        { setting: 'Shutter', value: '1/250+ (catch movement)' },
        { setting: 'Focus', value: 'AI Servo for stage walk' }
      ],
      challenges: ['Distance from stage', 'Crowded seating', 'Similar-looking grads', 'Limited movement'],
      gear: ['70-200mm or 100-400mm', '24-70mm for groups after', 'Teleconverter option', 'Comfortable shoes']
    }
  ];

  const currentEvent = eventTypes.find(e => e.id === selectedEvent) || eventTypes[0];

  const generalTips = [
    { tip: 'Scout the venue', detail: 'Visit beforehand to find angles, assess lighting, identify obstacles' },
    { tip: 'Create a shot list', detail: 'Must-have shots prevent missed moments in the chaos' },
    { tip: 'Backup everything twice', detail: 'Two bodies, extra cards and batteries, backup storage' },
    { tip: 'Dress appropriately', detail: 'Blend in but stay comfortable - you\'ll be moving a lot' },
    { tip: 'Arrive early', detail: 'Set up, test settings, meet key people before guests arrive' },
    { tip: 'Stay invisible', detail: 'Be present but unobtrusive - capture, don\'t interrupt' }
  ];

  const flashTechniques = [
    { name: 'Bounce Flash', use: 'Indoors with white/neutral ceilings', effect: 'Soft, natural-looking light' },
    { name: 'Dragging Shutter', use: 'Dim venues, dance floors', effect: 'Captures ambient + freezes subject' },
    { name: 'Off-Camera Flash', use: 'Formals, creative portraits', effect: 'Dimensional, professional lighting' },
    { name: 'Flash + Gel', use: 'Mixed lighting (tungsten, etc.)', effect: 'Color-balanced flash' }
  ];

  const canon550dSettings = {
    title: 'Canon 550D Event Quick Setup',
    settings: [
      { setting: 'Mode', value: 'Av (Aperture Priority)' },
      { setting: 'Aperture', value: 'f/2.8 - f/4' },
      { setting: 'ISO', value: 'Auto (max 1600-3200)' },
      { setting: 'Focus', value: 'AI Servo for movement' },
      { setting: 'Drive', value: 'High-speed continuous' },
      { setting: 'Metering', value: 'Evaluative' },
      { setting: 'WB', value: 'AWB or Custom' },
      { setting: 'Flash', value: '-1 to -2 EV compensation' }
    ],
    limitations: [
      'Buffer fills after ~6 RAW shots in burst',
      'ISO 3200+ gets noisy - use noise reduction',
      'No dual card slots - bring backups',
      'Single AF point more reliable than zone'
    ]
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🎉 Event Photography</h1>
        <p className="text-gray-400 mb-8">Capture moments that can&apos;t be recreated</p>

        {/* Event Type Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-8">
          {eventTypes.map(event => (
            <button
              key={event.id}
              onClick={() => setSelectedEvent(event.id)}
              className={`p-4 rounded-xl text-center transition-all ${
                selectedEvent === event.id
                  ? 'bg-pink-600 ring-2 ring-pink-400'
                  : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              <div className="text-2xl mb-1">{event.icon}</div>
              <div className="text-xs font-medium">{event.name}</div>
            </button>
          ))}
        </div>

        {/* Selected Event Details */}
        <div className="bg-gray-800 rounded-xl p-6 mb-8">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-pink-900/50 flex items-center justify-center text-3xl">
              {currentEvent.icon}
            </div>
            <div>
              <h2 className="text-2xl font-bold">{currentEvent.name}</h2>
              <p className="text-gray-400">{currentEvent.description}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-6">
            {/* Key Moments */}
            <div className="bg-gray-700/50 rounded-lg p-4">
              <h3 className="font-semibold text-pink-400 mb-3">📸 Key Moments to Capture</h3>
              <div className="flex flex-wrap gap-2">
                {currentEvent.keyMoments.map((moment, i) => (
                  <span key={i} className="text-xs px-2 py-1 bg-gray-600 rounded-full">
                    {moment}
                  </span>
                ))}
              </div>
            </div>

            {/* Settings */}
            <div className="bg-gray-700/50 rounded-lg p-4">
              <h3 className="font-semibold text-blue-400 mb-3">⚙️ Recommended Settings</h3>
              <div className="space-y-2">
                {currentEvent.settings.map((s, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-gray-400">{s.setting}</span>
                    <span className="font-mono">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Challenges */}
            <div className="bg-red-900/30 rounded-lg p-4">
              <h3 className="font-semibold text-red-400 mb-3">⚠️ Common Challenges</h3>
              <ul className="space-y-1 text-sm">
                {currentEvent.challenges.map((challenge, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-red-400">•</span>
                    {challenge}
                  </li>
                ))}
              </ul>
            </div>

            {/* Gear */}
            <div className="bg-green-900/30 rounded-lg p-4">
              <h3 className="font-semibold text-green-400 mb-3">🎒 Recommended Gear</h3>
              <ul className="space-y-1 text-sm">
                {currentEvent.gear.map((item, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-green-400">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Flash Techniques */}
        <h2 className="text-2xl font-bold mb-4">⚡ Flash Techniques for Events</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {flashTechniques.map((tech, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-yellow-400 mb-2">{tech.name}</h3>
              <p className="text-sm text-gray-400 mb-2"><strong>When:</strong> {tech.use}</p>
              <p className="text-sm text-gray-400"><strong>Effect:</strong> {tech.effect}</p>
            </div>
          ))}
        </div>

        {/* General Tips */}
        <h2 className="text-2xl font-bold mb-4">💡 Essential Event Photography Tips</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {generalTips.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-blue-400 mb-1">{item.tip}</h3>
              <p className="text-sm text-gray-400">{item.detail}</p>
            </div>
          ))}
        </div>

        {/* Canon 550D Settings */}
        <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">📷 {canon550dSettings.title}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-orange-400 mb-3">Quick Settings</h3>
              <div className="space-y-2">
                {canon550dSettings.settings.map((s, i) => (
                  <div key={i} className="flex justify-between text-sm bg-gray-800/50 px-3 py-2 rounded">
                    <span className="text-gray-400">{s.setting}</span>
                    <span className="font-mono">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-red-400 mb-3">550D Limitations</h3>
              <ul className="space-y-2 text-sm">
                {canon550dSettings.limitations.map((limit, i) => (
                  <li key={i} className="flex gap-2 bg-gray-800/50 px-3 py-2 rounded">
                    <span className="text-red-400">⚠</span>
                    {limit}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
