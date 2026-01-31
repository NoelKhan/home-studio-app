'use client';

import React, { useState } from 'react';
import Navigation from '@/components/Navigation';

export default function CameraMaintenancePage() {
  const [selectedSection, setSelectedSection] = useState('cleaning');

  const sections = [
    { id: 'cleaning', name: 'Cleaning', icon: '🧹' },
    { id: 'storage', name: 'Storage', icon: '📦' },
    { id: 'protection', name: 'Protection', icon: '🛡️' },
    { id: 'troubleshooting', name: 'Troubleshooting', icon: '🔧' }
  ];

  const sensorCleaning = {
    dryMethods: [
      { method: 'Blower', description: 'Rocket blower to remove loose dust', risk: 'Low', effectiveness: 'Good for loose particles' },
      { method: 'Sensor Brush', description: 'Specialized brush with static charge', risk: 'Low-Medium', effectiveness: 'Good for stubborn dust' }
    ],
    wetMethods: [
      { method: 'Sensor Swabs', description: 'Pre-moistened or dry swabs with solution', risk: 'Medium', effectiveness: 'Excellent for smudges/stuck particles' },
      { method: 'Professional', description: 'Send to authorized service center', risk: 'Lowest', effectiveness: 'Best, with warranty' }
    ],
    warnings: [
      'Never use compressed air cans (propellant residue)',
      'Never touch sensor with fingers',
      'Always use fully charged battery during cleaning',
      'Work in clean, dust-free environment'
    ]
  };

  const canon550dSensorClean = [
    { step: 1, action: 'Charge battery fully', note: 'Low battery = mirror can drop during cleaning' },
    { step: 2, action: 'Menu → Setup → Sensor cleaning → Clean manually', note: 'Mirror locks up, shutter opens' },
    { step: 3, action: 'Hold camera face-down', note: 'Gravity helps dust fall out' },
    { step: 4, action: 'Use blower (don\'t insert tip)', note: '5-6 gentle puffs' },
    { step: 5, action: 'Power off to close shutter', note: 'Check result with f/16 shot of white wall' }
  ];

  const lensCleaning = [
    { part: 'Front Element', how: 'Blower → Brush → Microfiber cloth (circular motion from center)', frequency: 'As needed' },
    { part: 'Rear Element', how: 'Blower only (very sensitive) → Brush if needed', frequency: 'Rarely - keep cap on' },
    { part: 'Filter', how: 'Same as front element - replace if scratched', frequency: 'Before every shoot' },
    { part: 'Barrel/Zoom Ring', how: 'Dry microfiber cloth, no liquids', frequency: 'Monthly' },
    { part: 'Contacts', how: 'Microfiber or lens pen, gentle pressure', frequency: 'If AF/aperture issues' }
  ];

  const cleaningKit = [
    { item: 'Rocket Blower', use: 'Dust removal from sensor and lens', price: '$10-20', essential: true },
    { item: 'Lens Pen', use: 'Cleaning lens and filter surfaces', price: '$8-15', essential: true },
    { item: 'Microfiber Cloths', use: 'Wiping lens, body, LCD', price: '$5-10 (pack)', essential: true },
    { item: 'Sensor Swabs', use: 'Wet sensor cleaning (APS-C size)', price: '$15-30 (12 pack)', essential: false },
    { item: 'Sensor Cleaning Fluid', use: 'With swabs for stubborn spots', price: '$10-15', essential: false },
    { item: 'Lens Brush', use: 'Dust from lens and body crevices', price: '$5-10', essential: true },
    { item: 'Sensor Loupe', use: 'Inspect sensor for dust', price: '$20-50', essential: false }
  ];

  const storageGuidelines = [
    { aspect: 'Humidity', ideal: '35-45% relative humidity', risk: 'Too dry = lubricants dry out. Too wet = fungus' },
    { aspect: 'Temperature', ideal: '15-25°C (59-77°F)', risk: 'Extreme temps damage electronics and lubricants' },
    { aspect: 'Silica Gel', ideal: 'Include in camera bag/dry cabinet', risk: 'Absorbs moisture, prevents fungus' },
    { aspect: 'Lens Storage', ideal: 'Front and rear caps on, upright', risk: 'Laying flat can settle dust on elements' },
    { aspect: 'Battery', ideal: 'Remove if storing >2 weeks, 40% charge', risk: 'Battery leakage, deep discharge damage' },
    { aspect: 'Memory Card', ideal: 'Remove from camera during storage', risk: 'Data corruption from ambient static' }
  ];

  const fungusPreventio = [
    { action: 'Use camera regularly', detail: 'UV light and airflow prevent fungus growth' },
    { action: 'Store with silica gel', detail: 'Keep humidity below 60%' },
    { action: 'Avoid sealed containers', detail: 'Some airflow is good' },
    { action: 'Never store wet gear', detail: 'Dry thoroughly before storage' },
    { action: 'Check regularly', detail: 'Early fungus can be cleaned; advanced cannot' },
    { action: 'Consider dry cabinet', detail: 'Best for humid climates, maintains 35-45% RH' }
  ];

  const protectionTips = [
    { scenario: 'Rain/Splash', protection: 'Rain cover, plastic bag with hole for lens, or waterproof housing', aftercare: 'Dry immediately, air out bag' },
    { scenario: 'Beach/Sand', protection: 'Weather-sealed body/lens, or plastic bag protection', aftercare: 'Blow sand off before opening, don\'t change lenses' },
    { scenario: 'Cold Weather', protection: 'Keep in bag when entering warm areas, extra batteries', aftercare: 'Let camera warm gradually to avoid condensation' },
    { scenario: 'Hot Weather', protection: 'Never leave in car, shade camera, white/silver bag', aftercare: 'Let cool before heavy use' },
    { scenario: 'Dust/Wind', protection: 'Weather sealing, avoid lens changes, use zoom instead', aftercare: 'Blow off dust before bagging' }
  ];

  const troubleshooting = [
    { problem: 'Err 01 (Communications)', cause: 'Lens contacts dirty/misaligned', fix: 'Clean contacts with microfiber, reseat lens' },
    { problem: 'Err 20 (Mechanical)', cause: 'Shutter/mirror mechanism issue', fix: 'Power cycle, if persists needs service' },
    { problem: 'Err 30 (Shutter malfunction)', cause: 'Shutter stuck or worn', fix: 'Professional service required' },
    { problem: 'Err 99 (Generic)', cause: 'Various - contacts, card, battery', fix: 'Remove battery, lens, card. Reinsert one at a time' },
    { problem: 'AF not working', cause: 'AF switch on lens, body mode', fix: 'Check lens AF switch, body AF mode' },
    { problem: 'Dark viewfinder', cause: 'Mirror stuck up, Live View on', fix: 'Exit Live View, power cycle' },
    { problem: 'Card error', cause: 'Corrupted or incompatible card', fix: 'Format in camera (not computer), try different card' },
    { problem: 'Battery draining fast', cause: 'Old battery, cold weather, settings', fix: 'New battery, disable Wi-Fi/GPS if available, shorter LCD review' }
  ];

  const maintenanceSchedule = [
    { frequency: 'Every Shoot', tasks: ['Wipe lens front element', 'Check battery level', 'Format card (after backup)', 'Quick body wipe'] },
    { frequency: 'Weekly', tasks: ['Full body cleaning', 'Check for sensor dust (test shot)', 'Clean bag interior', 'Check all caps and covers'] },
    { frequency: 'Monthly', tasks: ['Sensor dust check/blow', 'Clean all lens contacts', 'Check firmware version', 'Inspect for wear/damage'] },
    { frequency: 'Yearly', tasks: ['Professional sensor cleaning', 'Shutter count check', 'Full inspection', 'Consider CLA (clean, lubricate, adjust)'] }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔧 Camera Maintenance</h1>
        <p className="text-gray-400 mb-8">Keep your gear in peak condition for years of reliable use</p>

        {/* Section Selector */}
        <div className="flex flex-wrap gap-3 mb-8">
          {sections.map(section => (
            <button
              key={section.id}
              onClick={() => setSelectedSection(section.id)}
              className={`px-5 py-3 rounded-xl transition-all ${
                selectedSection === section.id
                  ? 'bg-green-600 ring-2 ring-green-400'
                  : 'bg-gray-800 hover:bg-gray-700'
              }`}
            >
              <span className="text-xl mr-2">{section.icon}</span>
              <span className="font-medium">{section.name}</span>
            </button>
          ))}
        </div>

        {/* Cleaning Section */}
        {selectedSection === 'cleaning' && (
          <>
            {/* Sensor Cleaning */}
            <h2 className="text-2xl font-bold mb-4">📷 Sensor Cleaning</h2>
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-gray-800 rounded-xl p-6">
                <h3 className="font-semibold text-blue-400 mb-4">Dry Methods (Start Here)</h3>
                <div className="space-y-3">
                  {sensorCleaning.dryMethods.map((method, i) => (
                    <div key={i} className="bg-gray-700/50 rounded-lg p-3">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-medium">{method.method}</span>
                        <span className={`text-xs px-2 py-0.5 rounded ${
                          method.risk === 'Low' ? 'bg-green-900 text-green-400' : 'bg-yellow-900 text-yellow-400'
                        }`}>Risk: {method.risk}</span>
                      </div>
                      <p className="text-sm text-gray-400">{method.description}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-gray-800 rounded-xl p-6">
                <h3 className="font-semibold text-purple-400 mb-4">Wet Methods (If Needed)</h3>
                <div className="space-y-3">
                  {sensorCleaning.wetMethods.map((method, i) => (
                    <div key={i} className="bg-gray-700/50 rounded-lg p-3">
                      <div className="flex justify-between items-center mb-1">
                        <span className="font-medium">{method.method}</span>
                        <span className={`text-xs px-2 py-0.5 rounded ${
                          method.risk === 'Lowest' ? 'bg-green-900 text-green-400' : 'bg-yellow-900 text-yellow-400'
                        }`}>Risk: {method.risk}</span>
                      </div>
                      <p className="text-sm text-gray-400">{method.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Canon 550D Specific */}
            <h3 className="text-xl font-bold mb-4">📷 Canon 550D Sensor Cleaning Steps</h3>
            <div className="bg-gray-800 rounded-xl p-6 mb-8">
              <div className="space-y-3">
                {canon550dSensorClean.map((step, i) => (
                  <div key={i} className="flex gap-4 items-center">
                    <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-bold shrink-0">
                      {step.step}
                    </div>
                    <div>
                      <span className="font-medium">{step.action}</span>
                      <span className="text-gray-400 text-sm ml-2">— {step.note}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 p-3 bg-red-900/30 rounded-lg">
                <h4 className="font-semibold text-red-400 mb-2">⚠️ Warnings</h4>
                <ul className="text-sm space-y-1">
                  {sensorCleaning.warnings.map((warning, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-red-400">•</span>
                      {warning}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Lens Cleaning */}
            <h3 className="text-xl font-bold mb-4">🔭 Lens Cleaning</h3>
            <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
              <table className="w-full text-sm">
                <thead className="bg-gray-700">
                  <tr>
                    <th className="px-4 py-3 text-left">Part</th>
                    <th className="px-4 py-3 text-left">How to Clean</th>
                    <th className="px-4 py-3 text-left">Frequency</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700">
                  {lensCleaning.map((item, i) => (
                    <tr key={i}>
                      <td className="px-4 py-3 font-medium">{item.part}</td>
                      <td className="px-4 py-3 text-gray-400">{item.how}</td>
                      <td className="px-4 py-3">{item.frequency}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Cleaning Kit */}
            <h3 className="text-xl font-bold mb-4">🧰 Recommended Cleaning Kit</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {cleaningKit.map((item, i) => (
                <div key={i} className={`bg-gray-800 rounded-xl p-4 ${item.essential ? 'ring-1 ring-green-500/50' : ''}`}>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-semibold">{item.item}</h4>
                    {item.essential && <span className="text-xs text-green-400">Essential</span>}
                  </div>
                  <p className="text-sm text-gray-400 mb-1">{item.use}</p>
                  <p className="text-sm text-green-400">{item.price}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Storage Section */}
        {selectedSection === 'storage' && (
          <>
            <h2 className="text-2xl font-bold mb-4">📦 Storage Guidelines</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {storageGuidelines.map((item, i) => (
                <div key={i} className="bg-gray-800 rounded-xl p-4">
                  <h3 className="font-semibold text-blue-400 mb-2">{item.aspect}</h3>
                  <p className="text-sm text-green-400 mb-2">✓ {item.ideal}</p>
                  <p className="text-xs text-red-400/80">Risk: {item.risk}</p>
                </div>
              ))}
            </div>

            <h3 className="text-xl font-bold mb-4">🍄 Fungus Prevention</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {fungusPreventio.map((item, i) => (
                <div key={i} className="bg-gray-800 rounded-xl p-4 border-l-4 border-yellow-500">
                  <h4 className="font-semibold mb-1">{item.action}</h4>
                  <p className="text-sm text-gray-400">{item.detail}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Protection Section */}
        {selectedSection === 'protection' && (
          <>
            <h2 className="text-2xl font-bold mb-4">🛡️ Environmental Protection</h2>
            <div className="space-y-4 mb-8">
              {protectionTips.map((tip, i) => (
                <div key={i} className="bg-gray-800 rounded-xl p-4">
                  <h3 className="font-semibold text-purple-400 mb-2">{tip.scenario}</h3>
                  <div className="grid sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-400">Protection:</span>
                      <p>{tip.protection}</p>
                    </div>
                    <div>
                      <span className="text-gray-400">Aftercare:</span>
                      <p>{tip.aftercare}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Troubleshooting Section */}
        {selectedSection === 'troubleshooting' && (
          <>
            <h2 className="text-2xl font-bold mb-4">🔧 Common Problems & Solutions</h2>
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {troubleshooting.map((item, i) => (
                <div key={i} className="bg-gray-800 rounded-xl p-4">
                  <h3 className="font-semibold text-red-400 mb-2">{item.problem}</h3>
                  <p className="text-sm text-gray-400 mb-2"><strong>Cause:</strong> {item.cause}</p>
                  <p className="text-sm text-green-400"><strong>Fix:</strong> {item.fix}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Maintenance Schedule */}
        <div className="bg-gradient-to-r from-green-900/50 to-blue-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">📅 Maintenance Schedule</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {maintenanceSchedule.map((schedule, i) => (
              <div key={i} className="bg-gray-800/50 rounded-lg p-4">
                <h3 className="font-semibold text-green-400 mb-3">{schedule.frequency}</h3>
                <ul className="space-y-1 text-sm">
                  {schedule.tasks.map((task, j) => (
                    <li key={j} className="flex gap-2">
                      <span className="text-green-400">☐</span>
                      {task}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
