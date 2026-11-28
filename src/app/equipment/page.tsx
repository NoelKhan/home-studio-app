'use client';

import Link from 'next/link';
import { CANON_550D, RECOMMENDED_LENSES, HOME_STUDIO_ACCESSORIES, EQUIPMENT_ASSESSMENT } from '@/data/equipment';

export default function EquipmentPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <header className="bg-black bg-opacity-50 border-b border-slate-700">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <Link href="/" className="text-blue-400 hover:text-blue-300 mb-4 inline-block">
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-white mb-2">⚙️ Equipment Assessment</h1>
          <p className="text-gray-300">Canon 550D specs, lenses, and accessories</p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* Camera Section */}
        <section className="bg-slate-700 rounded-lg p-8 border border-slate-600 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Canon EOS 550D (Rebel T2i)</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Key Specifications</h3>
              <ul className="space-y-2 text-gray-300">
                <li><strong>Megapixels:</strong> {CANON_550D.megapixels}MP</li>
                <li><strong>Sensor:</strong> {CANON_550D.sensor}</li>
                <li><strong>ISO Range:</strong> {CANON_550D.isoRange}</li>
                <li><strong>Shutter Speed:</strong> {CANON_550D.shutterSpeed}</li>
                <li><strong>Weight:</strong> {CANON_550D.weight}g with battery & card</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Why It&apos;s Great for Home Studio</h3>
              <ul className="space-y-2">
                {CANON_550D.features.map((feature, idx) => (
                  <li key={idx} className="text-gray-300">✓ {feature}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 p-4 bg-blue-900 bg-opacity-30 border border-blue-700 rounded">
            <p className="text-blue-100">
              <strong>Score:</strong> {EQUIPMENT_ASSESSMENT.cameraReadiness.score}/10 - {EQUIPMENT_ASSESSMENT.cameraReadiness.notes}
            </p>
          </div>
        </section>

        {/* Lenses Section */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Recommended Lenses</h2>
          <div className="space-y-6">
            {RECOMMENDED_LENSES.map((lens, idx) => (
              <div key={idx} className="bg-slate-700 rounded-lg p-6 border border-slate-600">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white">{lens.name}</h3>
                    {lens.recommendation && (
                      <span className="inline-block bg-green-600 text-white text-xs px-2 py-1 rounded mt-2">
                        ⭐ Highly Recommended
                      </span>
                    )}
                  </div>
                  <span className="text-blue-300 font-semibold">{lens.price}</span>
                </div>
                
                <p className="text-gray-300 mb-4">{lens.useCase}</p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <span className="text-gray-400 text-sm">Focal Length</span>
                    <p className="text-white font-semibold">{lens.focalLength}</p>
                  </div>
                  <div>
                    <span className="text-gray-400 text-sm">Max Aperture</span>
                    <p className="text-white font-semibold">{lens.maxAperture}</p>
                  </div>
                  <div>
                    <span className="text-gray-400 text-sm">Min Focus</span>
                    <p className="text-white font-semibold">{lens.minFocusDistance}m</p>
                  </div>
                  <div>
                    <span className="text-gray-400 text-sm">Weight</span>
                    <p className="text-white font-semibold">{lens.weight}g</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Accessories Section */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Essential Accessories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {HOME_STUDIO_ACCESSORIES.map((accessory, idx) => (
              <div key={idx} className="bg-slate-700 rounded-lg p-6 border border-slate-600">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{accessory.name}</h3>
                    {accessory.essential && (
                      <span className="inline-block bg-red-600 text-white text-xs px-2 py-1 rounded mt-2">
                        Essential
                      </span>
                    )}
                  </div>
                  <span className="text-blue-300 font-semibold text-sm">{accessory.price}</span>
                </div>
                
                <p className="text-gray-300 text-sm mb-3">{accessory.description}</p>
                
                <div className="flex gap-2 text-xs">
                  <span className="bg-slate-600 text-gray-200 px-2 py-1 rounded">
                    {accessory.category}
                  </span>
                  <span className="bg-slate-600 text-gray-200 px-2 py-1 rounded">
                    Space: {accessory.spaceRequired}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Budget Tiers */}
        <section className="mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Budget Equipment Tiers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.entries(EQUIPMENT_ASSESSMENT.budgetTiers).map(([tier, details]: any) => (
              <div key={tier} className="bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg p-6 border border-slate-600">
                <h3 className="text-xl font-semibold text-white mb-2 capitalize">{tier}</h3>
                <p className="text-blue-300 font-bold text-lg mb-4">{details.cost}</p>
                <p className="text-gray-300 text-sm mb-4">{details.description}</p>
                <div>
                  <p className="text-gray-400 text-sm font-semibold mb-2">Includes:</p>
                  <ul className="space-y-1">
                    {details.items.map((item: string, idx: number) => (
                      <li key={idx} className="text-gray-300 text-sm">✓ {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Next Purchase Recommendation */}
        <section className="bg-purple-900 bg-opacity-30 border border-purple-700 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-white mb-6">Recommended Next Purchases</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.entries(EQUIPMENT_ASSESSMENT.recommendedNextPurchase).map(([priority, item]: any) => (
              <div key={priority} className="bg-slate-700 rounded p-4">
                <p className="text-gray-400 text-sm font-semibold">{priority}</p>
                <p className="text-white font-semibold mt-1">{item}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
