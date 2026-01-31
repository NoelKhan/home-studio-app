'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function SilhouettesPage() {
  const steps = [
    { step: 1, title: 'Find Strong Backlight', detail: 'Position subject between camera and light source (sun, window, lamp)' },
    { step: 2, title: 'Choose Recognizable Shape', detail: 'Profile views, distinct poses, props that read clearly as outlines' },
    { step: 3, title: 'Meter for Background', detail: 'Point camera at bright area, lock exposure, recompose' },
    { step: 4, title: 'Expose for Highlights', detail: 'Underexpose by 1-2 stops from camera suggestion' },
    { step: 5, title: 'Check Histogram', detail: 'Should be weighted left (dark) with spike on right (bright background)' }
  ];

  const cameraSettings = [
    { setting: 'Mode', value: 'Manual or Aperture Priority with -2 EV', why: 'Full control over exposure' },
    { setting: 'Metering', value: 'Spot metering on sky/background', why: 'Exposes for bright area, darkens subject' },
    { setting: 'Aperture', value: 'f/8 - f/11', why: 'Sharp throughout, sun stars at smaller apertures' },
    { setting: 'Shutter', value: '1/250 or faster', why: 'Freeze motion, prevent overexposure' },
    { setting: 'ISO', value: '100', why: 'Maximum dynamic range, clean files' },
    { setting: 'Focus', value: 'On subject edge/outline', why: 'Sharp silhouette outline is key' }
  ];

  const bestSubjects = [
    { subject: 'People in Profile', tip: 'Side view shows features clearly' },
    { subject: 'Couples/Groups', tip: 'Leave space between figures' },
    { subject: 'Trees', tip: 'Bare branches create intricate patterns' },
    { subject: 'Buildings/Architecture', tip: 'Distinctive shapes work best' },
    { subject: 'Animals', tip: 'Recognizable silhouettes (birds, horses)' },
    { subject: 'Objects with Shape', tip: 'Bicycles, umbrellas, instruments' }
  ];

  const commonMistakes = [
    { mistake: 'Overlapping elements', fix: 'Separate subjects, leave gaps between shapes' },
    { mistake: 'Unrecognizable pose', fix: 'Use profile, spread limbs, avoid front-on' },
    { mistake: 'Partially lit subject', fix: 'Move to stronger backlight or adjust angle' },
    { mistake: 'Boring background', fix: 'Colorful sunset, dramatic sky, interesting texture' },
    { mistake: 'Subject too small', fix: 'Get closer or use longer lens' }
  ];

  const lightSources = [
    { source: 'Sunset/Sunrise', quality: 'Best - colorful, dramatic, warm', timing: 'Golden hour to 30 min after sunset' },
    { source: 'Window Light', quality: 'Great - soft, controllable', timing: 'Anytime, best with sheer curtains' },
    { source: 'Artificial Light', quality: 'Good - creative control', timing: 'Anytime, studio or street lights' },
    { source: 'Fire/Flames', quality: 'Dramatic - warm, flickering', timing: 'Night, campfires, candles' },
    { source: 'Overcast Sky', quality: 'Soft - subtle silhouettes', timing: 'Works but less dramatic' }
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌅 Silhouette Photography</h1>
        <p className="text-gray-400 mb-8">Create dramatic outlines against bright backgrounds</p>

        {/* Steps */}
        <h2 className="text-2xl font-bold mb-4">📋 How to Shoot Silhouettes</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {steps.map((item) => (
            <div key={item.step} className="bg-gray-800 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-full bg-orange-600 flex items-center justify-center font-bold">{item.step}</div>
                <h3 className="font-semibold">{item.title}</h3>
              </div>
              <p className="text-sm text-gray-400">{item.detail}</p>
            </div>
          ))}
        </div>

        {/* Camera Settings */}
        <h2 className="text-2xl font-bold mb-4">⚙️ Canon 550D Settings</h2>
        <div className="bg-gray-800 rounded-xl overflow-hidden mb-8">
          {cameraSettings.map((row, i) => (
            <div key={i} className="flex items-center gap-4 p-4 border-b border-gray-700 last:border-0">
              <div className="font-semibold w-24">{row.setting}</div>
              <div className="text-blue-400 flex-1">{row.value}</div>
              <div className="text-gray-400 text-sm hidden sm:block flex-1">{row.why}</div>
            </div>
          ))}
        </div>

        {/* Best Subjects */}
        <h2 className="text-2xl font-bold mb-4">🎭 Best Silhouette Subjects</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {bestSubjects.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4">
              <h3 className="font-semibold text-purple-400">{item.subject}</h3>
              <p className="text-sm text-gray-400">{item.tip}</p>
            </div>
          ))}
        </div>

        {/* Light Sources */}
        <h2 className="text-2xl font-bold mb-4">💡 Light Sources</h2>
        <div className="space-y-3 mb-8">
          {lightSources.map((item, i) => (
            <div key={i} className="bg-gray-800 rounded-xl p-4 flex flex-wrap gap-4 items-center">
              <div className="font-semibold w-32">{item.source}</div>
              <div className="text-yellow-400 flex-1">{item.quality}</div>
              <div className="text-gray-400 text-sm">{item.timing}</div>
            </div>
          ))}
        </div>

        {/* Common Mistakes */}
        <div className="bg-gradient-to-r from-red-900/30 to-orange-900/30 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">⚠️ Common Mistakes</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {commonMistakes.map((item, i) => (
              <div key={i} className="bg-gray-800/50 rounded-lg p-3">
                <p className="text-red-400 text-sm mb-1">❌ {item.mistake}</p>
                <p className="text-green-400 text-sm">✓ {item.fix}</p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}