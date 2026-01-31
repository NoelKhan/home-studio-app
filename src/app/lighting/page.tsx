'use client';

import Link from 'next/link';
import { LIGHTING_SETUPS, APARTMENT_LIGHTING_GUIDE } from '@/data/lighting';
import LightingDiagram from '@/components/LightingDiagram';

export default function LightingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <header className="bg-black bg-opacity-50 border-b border-slate-700">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <Link href="/" className="text-blue-400 hover:text-blue-300 mb-4 inline-block">
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-white mb-2">💡 Lighting Setups</h1>
          <p className="text-gray-300">Master lighting configurations for home studio photography</p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* Lighting Setups */}
        <div className="space-y-6 mb-12">
          {LIGHTING_SETUPS.map((setup, idx) => (
            <div key={idx} className="bg-slate-700 rounded-lg p-8 border border-slate-600">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-white">{setup.name}</h2>
                  <p className="text-gray-400 text-sm mt-1">Style: <strong>{setup.style}</strong></p>
                </div>
                <div className="text-right">
                  <span className="inline-block bg-amber-600 text-white px-3 py-1 rounded text-sm font-semibold">
                    {setup.difficulty}
                  </span>
                  <p className="text-gray-400 text-xs mt-2">Space: {setup.spaceRequired}</p>
                </div>
              </div>

              <p className="text-gray-300 mb-6">{setup.description}</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Equipment</h3>
                  <ul className="space-y-1 text-gray-300">
                    {setup.equipment.map((item, i) => (
                      <li key={i}>• {item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Modifiers</h3>
                  <ul className="space-y-1 text-gray-300">
                    {setup.modifiers.map((item, i) => (
                      <li key={i}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 bg-slate-800 p-4 rounded">
                <div>
                  <p className="text-gray-400 text-sm">Intensity</p>
                  <p className="text-white font-bold">{setup.intensity}/10</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Color Temp</p>
                  <p className="text-white font-bold">{setup.colorTemperature}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-gray-400 text-sm">Light Placement</p>
                  <p className="text-white font-bold">{setup.placement.map(p => p.position).join(', ')}</p>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Light Placement Details</h3>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {/* Visual Diagram */}
                  <LightingDiagram 
                    setupName={setup.name}
                    style={setup.style}
                    placements={setup.placement}
                  />
                  
                  {/* Text Details */}
                  <div className="space-y-3">
                    {setup.placement.map((placement, i) => (
                      <div key={i} className="bg-slate-800 p-3 rounded">
                        <p className="text-white font-semibold">{placement.position}</p>
                        <p className="text-gray-300 text-sm">
                          <strong>Distance:</strong> {placement.distance}
                        </p>
                        <p className="text-gray-300 text-sm">
                          <strong>Angle:</strong> {placement.angle}
                        </p>
                        {placement.notes && (
                          <p className="text-gray-300 text-sm mt-1">
                            <strong>Notes:</strong> {placement.notes}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Apartment-Specific Guides */}
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Apartment-Specific Setup Guide</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Object.entries(APARTMENT_LIGHTING_GUIDE.studioSize).map(([size, details]: any) => (
                <div key={size} className="bg-slate-700 rounded-lg p-6 border border-slate-600">
                  <h3 className="text-xl font-semibold text-white mb-3 capitalize">{size}</h3>
                  <p className="text-blue-300 font-semibold text-sm mb-4">{details.recommendation}</p>
                  <div className="mb-4">
                    <p className="text-gray-400 text-sm font-semibold mb-2">Best Setups:</p>
                    <ul className="space-y-1">
                      {details.setups.map((setup: string, i: number) => (
                        <li key={i} className="text-gray-300 text-sm">✓ {setup}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm font-semibold mb-2">Tips:</p>
                    <ul className="space-y-1">
                      {details.tips.map((tip: string, i: number) => (
                        <li key={i} className="text-gray-300 text-sm">• {tip}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Budget Lighting Options */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Budget Lighting Options</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Object.entries(APARTMENT_LIGHTING_GUIDE.budgetLightingOptions).map(([budget, options]: any) => (
                <div key={budget}>
                  <h3 className="text-lg font-semibold text-white mb-4 capitalize">{budget}</h3>
                  <div className="space-y-4">
                    {options.map((option: any, idx: number) => (
                      <div key={idx} className="bg-slate-700 rounded p-4 border border-slate-600">
                        <p className="text-white font-semibold mb-2">{option.setup}</p>
                        <p className="text-blue-300 font-bold text-sm mb-2">{option.cost}</p>
                        <p className="text-gray-300 text-xs mb-2"><strong>Requirements:</strong> {option.requirements}</p>
                        <p className="text-gray-300 text-xs"><strong>Quality:</strong> {option.quality}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Problem Solutions */}
          <div className="bg-slate-700 rounded-lg p-8 border border-slate-600">
            <h2 className="text-2xl font-bold text-white mb-6">Common Lighting Problems & Solutions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(APARTMENT_LIGHTING_GUIDE.problemSolutions).map(([problem, solution]: any) => (
                <div key={problem} className="bg-slate-800 p-4 rounded border border-slate-600">
                  <p className="text-white font-semibold mb-2">❌ {problem}</p>
                  <p className="text-gray-300">✓ {solution}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Noise Limitations */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Noise Limitations Guidance</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(APARTMENT_LIGHTING_GUIDE.noiseLimitations).map(([hasLimitations, details]: any) => (
                <div key={hasLimitations} className="bg-slate-700 rounded-lg p-6 border border-slate-600">
                  <h3 className="text-lg font-semibold text-white mb-4">
                    {hasLimitations === 'yes' ? '🔇 With Noise Restrictions' : '🔊 No Noise Restrictions'}
                  </h3>
                  <p className="text-blue-300 font-semibold mb-4">{details.recommendation}</p>
                  <div className="mb-4">
                    <p className="text-gray-400 font-semibold text-sm mb-2">Recommended Equipment:</p>
                    <ul className="space-y-1">
                      {details.equipment.map((item: string, i: number) => (
                        <li key={i} className="text-gray-300 text-sm">✓ {item}</li>
                      ))}
                    </ul>
                  </div>
                  {details.avoid && (
                    <div>
                      <p className="text-gray-400 font-semibold text-sm mb-2">Avoid:</p>
                      <ul className="space-y-1">
                        {details.avoid.map((item: string, i: number) => (
                          <li key={i} className="text-red-400 text-sm">✗ {item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {details.note && (
                    <p className="text-gray-300 text-sm mt-4 italic">{details.note}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
