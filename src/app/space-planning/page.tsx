'use client';

import Link from 'next/link';
import { SPACE_CONFIGURATIONS } from '@/data/backgrounds';

export default function SpacePlanningPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <header className="bg-black bg-opacity-50 border-b border-slate-700">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <Link href="/" className="text-blue-400 hover:text-blue-300 mb-4 inline-block">
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-white mb-2">📐 Space Planning</h1>
          <p className="text-gray-300">Optimize your apartment for photography</p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {Object.entries(SPACE_CONFIGURATIONS).map(([size, config]: any) => (
            <div key={size} className="bg-slate-700 rounded-lg p-8 border border-slate-600">
              <h2 className="text-2xl font-bold text-white mb-2 capitalize">{size}</h2>
              <p className="text-blue-300 font-semibold mb-6">{config.squareFeet} sq ft</p>

              <div className="space-y-6">
                <div>
                  <p className="text-gray-400 font-semibold text-sm mb-2">Shooting Area</p>
                  <p className="text-white">{config.shootingArea}</p>
                </div>

                <div>
                  <p className="text-gray-400 font-semibold text-sm mb-2">Max Depth</p>
                  <p className="text-white">{config.maxDepth}</p>
                </div>

                <div>
                  <p className="text-gray-400 font-semibold text-sm mb-2">Recommended Poses</p>
                  <ul className="space-y-1">
                    {config.poses.map((pose: string, i: number) => (
                      <li key={i} className="text-gray-300 text-sm">✓ {pose}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-gray-400 font-semibold text-sm mb-2">Ideal Genres</p>
                  <ul className="space-y-1">
                    {config.genres.map((genre: string, i: number) => (
                      <li key={i} className="text-gray-300 text-sm">✓ {genre}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-slate-800 p-4 rounded">
                  <p className="text-gray-400 font-semibold text-sm mb-2">Setup Recommendations</p>
                  <ul className="space-y-2 text-sm">
                    {Object.entries(config.recommendations).map(([item, recommendation]: any) => (
                      <li key={item}>
                        <p className="text-gray-300 font-semibold capitalize">{item}:</p>
                        <p className="text-gray-400">{recommendation}</p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-cyan-900 bg-opacity-20 border border-cyan-700 p-4 rounded">
                  <p className="text-cyan-300 font-semibold text-sm mb-2">Tips</p>
                  <ul className="space-y-1">
                    {config.tips.map((tip: string, i: number) => (
                      <li key={i} className="text-gray-300 text-sm">• {tip}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* General Space Optimization */}
        <div className="mt-12 space-y-8">
          <div className="bg-slate-700 rounded-lg p-8 border border-slate-600">
            <h2 className="text-2xl font-bold text-white mb-6">Maximize Natural Light</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <li className="flex gap-3">
                <span className="text-yellow-400 flex-shrink-0">☀️</span>
                <span className="text-gray-300">Position shooting area near windows</span>
              </li>
              <li className="flex gap-3">
                <span className="text-yellow-400 flex-shrink-0">☀️</span>
                <span className="text-gray-300">Use sheer curtains to diffuse harsh sunlight</span>
              </li>
              <li className="flex gap-3">
                <span className="text-yellow-400 flex-shrink-0">☀️</span>
                <span className="text-gray-300">Shoot during golden hour for warm, flattering light</span>
              </li>
              <li className="flex gap-3">
                <span className="text-yellow-400 flex-shrink-0">☀️</span>
                <span className="text-gray-300">Overcast days provide perfect diffused light</span>
              </li>
              <li className="flex gap-3">
                <span className="text-yellow-400 flex-shrink-0">☀️</span>
                <span className="text-gray-300">Clean windows increase light penetration</span>
              </li>
            </ul>
          </div>

          <div className="bg-slate-700 rounded-lg p-8 border border-slate-600">
            <h2 className="text-2xl font-bold text-white mb-6">Equipment Storage Solutions</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <li className="flex gap-3">
                <span className="text-purple-400 flex-shrink-0">📦</span>
                <span className="text-gray-300">Use lightweight, collapsible equipment</span>
              </li>
              <li className="flex gap-3">
                <span className="text-purple-400 flex-shrink-0">📦</span>
                <span className="text-gray-300">Consider wall-mounted stands when possible</span>
              </li>
              <li className="flex gap-3">
                <span className="text-purple-400 flex-shrink-0">📦</span>
                <span className="text-gray-300">Vertical storage for backdrops and stands</span>
              </li>
              <li className="flex gap-3">
                <span className="text-purple-400 flex-shrink-0">📦</span>
                <span className="text-gray-300">Fold equipment immediately after use</span>
              </li>
              <li className="flex gap-3">
                <span className="text-purple-400 flex-shrink-0">📦</span>
                <span className="text-gray-300">Use plastic bins for organized storage</span>
              </li>
              <li className="flex gap-3">
                <span className="text-purple-400 flex-shrink-0">📦</span>
                <span className="text-gray-300">Label containers for quick access</span>
              </li>
            </ul>
          </div>

          <div className="bg-slate-700 rounded-lg p-8 border border-slate-600">
            <h2 className="text-2xl font-bold text-white mb-6">Furniture as Props</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <li className="flex gap-3">
                <span className="text-green-400 flex-shrink-0">🪑</span>
                <span className="text-gray-300">Chairs for seating and support</span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400 flex-shrink-0">🪑</span>
                <span className="text-gray-300">Couch arms for positioning subjects</span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400 flex-shrink-0">🪑</span>
                <span className="text-gray-300">Bed as shooting platform for low angles</span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400 flex-shrink-0">🪑</span>
                <span className="text-gray-300">Tables for product photography</span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400 flex-shrink-0">🪑</span>
                <span className="text-gray-300">Shelving as rustic backgrounds</span>
              </li>
              <li className="flex gap-3">
                <span className="text-green-400 flex-shrink-0">🪑</span>
                <span className="text-gray-300">Doorways for framing shots</span>
              </li>
            </ul>
          </div>

          <div className="bg-slate-700 rounded-lg p-8 border border-slate-600">
            <h2 className="text-2xl font-bold text-white mb-6">Creative Background Ideas</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <li className="flex gap-3">
                <span className="text-blue-400 flex-shrink-0">✨</span>
                <span className="text-gray-300">Use apartment walls without additional backdrop</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-400 flex-shrink-0">✨</span>
                <span className="text-gray-300">Windows as natural backdrop</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-400 flex-shrink-0">✨</span>
                <span className="text-gray-300">Mirrors for creative compositions</span>
              </li>
              <li className="flex gap-3">
                <span className="text-blue-400 flex-shrink-0">✨</span>
                <span className="text-gray-300">Shelving and decor as textured backgrounds</span>
              </li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
