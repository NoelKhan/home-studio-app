'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function UVPhotoPage() {
  const uvTypes = [
    { type: 'UV Fluorescence', desc: 'Photograph subjects glowing under UV light', light: 'UV-A blacklight', filter: 'UV blocking filter on lens' },
    { type: 'Reflected UV', desc: 'Capture UV light reflected by subjects', light: 'UV flash/sun', filter: 'UV pass filter (blocks visible)' },
    { type: 'UV-Induced Visible', desc: 'UV causes visible fluorescence', light: 'UV-A light', filter: 'None or UV cut' }
  ];

  const equipmentNeeded = [
    { item: 'UV Light Source', desc: '365nm or 395nm LED, higher wattage better', essential: true },
    { item: 'Converted Camera', desc: 'Full spectrum or UV-only conversion', essential: 'For reflected UV' },
    { item: 'UV Pass Filter', desc: 'Baader U, Hoya U-340 (blocks visible light)', essential: 'For reflected UV' },
    { item: 'Tripod', desc: 'Long exposures common', essential: true },
    { item: 'UV Safety Glasses', desc: 'Protect your eyes from UV exposure', essential: true },
    { item: 'Dark Room', desc: 'No ambient light contamination', essential: true }
  ];

  const fluorescingSubjects = [
    { subject: 'Scorpions', glow: 'Bright cyan/green', note: 'Very dramatic!' },
    { subject: 'Minerals/Rocks', glow: 'Various colors', note: 'Fluorite, calcite, etc.' },
    { subject: 'Flowers', glow: 'Patterns invisible to us', note: 'Pollinators see these' },
    { subject: 'Tonic Water', glow: 'Bright blue', note: 'Quinine fluoresces' },
    { subject: 'White Clothing', glow: 'Bright white/blue', note: 'Optical brighteners' },
    { subject: 'Teeth/Nails', glow: 'Varies', note: 'Health indicators' },
    { subject: 'Certain Plastics', glow: 'Various', note: 'UV stabilizers' },
    { subject: 'Art Forgeries', glow: 'Different from original', note: 'Modern materials differ' }
  ];

  const cameraSettings = [
    { setting: 'Mode', value: 'Manual', reason: 'Metering unreliable' },
    { setting: 'Aperture', value: 'f/4 - f/8', reason: 'Balance light and sharpness' },
    { setting: 'Shutter', value: '1-30 seconds', reason: 'Depends on fluorescence brightness' },
    { setting: 'ISO', value: '800-3200', reason: 'Often needed for dim fluorescence' },
    { setting: 'White Balance', value: 'Custom or tungsten', reason: 'Adjust for UV cast' },
    { setting: 'Focus', value: 'Manual with visible light first', reason: 'Can\'t see to focus in UV' }
  ];

  const safetyWarnings = [
    'Never look directly at UV light source',
    'Wear UV-blocking safety glasses',
    'Limit skin exposure time',
    'Keep UV lights away from children',
    '365nm safer than 254nm (germicidal)',
    'Don\'t photograph people\'s eyes with UV on'
  ];

  const shootingTips = [
    'Completely dark room essential',
    'Turn off UV to focus, turn on to shoot',
    'Test with phone camera first (sees some UV)',
    'Bracket exposures widely',
    'Minerals: rotate to see different faces',
    'Stack exposures for better quality',
    'RAW essential for color flexibility',
    'Get creative with multiple UV colors'
  ];

  const postTips = [
    'Adjust white balance to neutralize UV cast',
    'Increase saturation for vivid fluorescence',
    'Use selective color to enhance specific glows',
    'Stack multiple exposures for noise reduction',
    'Consider converting to B&W for artistic effect'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🔮 UV Photography</h1>
        <p className="text-gray-400 mb-8">Reveal hidden fluorescence and ultraviolet world</p>

        {/* UV Types */}
        <h2 className="text-2xl font-bold mb-4">📊 UV Photography Types</h2>
        <div className="grid sm:grid-cols-3 gap-4 mb-8">
          {uvTypes.map((t, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-violet-400 mb-2">{t.type}</h3>
              <p className="text-sm text-gray-400 mb-2">{t.desc}</p>
              <p className="text-xs text-blue-400">Light: {t.light}</p>
              <p className="text-xs text-green-400">Filter: {t.filter}</p>
            </div>
          ))}
        </div>

        {/* Equipment */}
        <h2 className="text-2xl font-bold mb-4">🛠️ Equipment Needed</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {equipmentNeeded.map((e, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <div className="flex items-start gap-2">
                <span className={e.essential === true ? 'text-green-400' : e.essential === 'For reflected UV' ? 'text-yellow-400' : 'text-gray-400'}>{e.essential === true ? '✓' : '○'}</span>
                <div>
                  <h3 className="font-semibold">{e.item}</h3>
                  <p className="text-sm text-gray-400">{e.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Fluorescing Subjects */}
        <h2 className="text-2xl font-bold mb-4">✨ Fluorescing Subjects</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {fluorescingSubjects.map((s, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{s.subject}</h3>
              <p className="text-sm text-green-400">{s.glow}</p>
              <p className="text-xs text-gray-400">{s.note}</p>
            </div>
          ))}
        </div>

        {/* Camera Settings */}
        <h2 className="text-2xl font-bold mb-4">⚙️ Camera Settings</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {cameraSettings.map((row, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-semibold w-28">{row.setting}</div>
              <div className="text-green-400 w-36">{row.value}</div>
              <div className="text-gray-400 text-sm flex-1">{row.reason}</div>
            </div>
          ))}
        </div>

        {/* Safety & Tips */}
        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-red-900/50 to-orange-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4 text-red-400">⚠️ Safety First</h2>
            {safetyWarnings.map((w, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-red-400">!</span>{w}</div>)}
          </div>
          <div className="bg-gradient-to-r from-violet-900/50 to-purple-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">📸 Shooting Tips</h2>
            {shootingTips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-violet-400">•</span>{t}</div>)}
          </div>
          <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-6">
            <h2 className="text-xl font-bold mb-4">💻 Post-Processing</h2>
            {postTips.map((t, i) => <div key={i} className="flex gap-2 text-sm mb-2"><span className="text-blue-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}