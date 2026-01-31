'use client';

import Link from 'next/link';
import { useState } from 'react';
import { POSE_DATABASE, GENRE_GUIDES, SMALL_SPACE_POSES } from '@/data/poses';
import PoseImage from '@/components/PoseImage';

export default function PosesPage() {
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);

  const filteredPoses = selectedGenre
    ? POSE_DATABASE.filter(pose => pose.genre.includes(selectedGenre as any))
    : POSE_DATABASE;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <header className="bg-black bg-opacity-50 border-b border-slate-700">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <Link href="/" className="text-blue-400 hover:text-blue-300 mb-4 inline-block">
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-white mb-2">🎭 Poses & Posing Guide</h1>
          <p className="text-gray-300">30+ poses optimized for small space home studio photography</p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* Genre Filter */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-white mb-4">Filter by Genre</h2>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedGenre(null)}
              className={`px-4 py-2 rounded font-semibold transition ${
                selectedGenre === null
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
              }`}
            >
              All Poses ({POSE_DATABASE.length})
            </button>
            {['portrait', 'headshot', 'couple', 'self-portrait', 'lifestyle'].map(genre => {
              const count = POSE_DATABASE.filter(p => p.genre.includes(genre as any)).length;
              return (
                <button
                  key={genre}
                  onClick={() => setSelectedGenre(genre)}
                  className={`px-4 py-2 rounded font-semibold transition capitalize ${
                    selectedGenre === genre
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-700 text-gray-300 hover:bg-slate-600'
                  }`}
                >
                  {genre} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Poses Grid */}
        <div className="space-y-6 mb-12">
          {filteredPoses.map(pose => (
            <div key={pose.id} className="bg-slate-700 rounded-lg p-8 border border-slate-600">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Pose Image */}
                <div className="lg:col-span-1">
                  <PoseImage 
                    poseName={pose.name} 
                    genre={pose.genre[0]} 
                    className="w-full h-48 lg:h-full"
                  />
                </div>

                {/* Pose Details */}
                <div className="lg:col-span-2">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h2 className="text-2xl font-bold text-white">{pose.name}</h2>
                      <p className="text-gray-400 mt-1">{pose.description}</p>
                    </div>
                    <div className="text-right flex flex-wrap gap-2 justify-end">
                      <span className="inline-block bg-pink-600 text-white px-3 py-1 rounded text-sm font-semibold">
                        {pose.difficulty}
                      </span>
                      <span className="inline-block bg-slate-600 text-gray-200 px-3 py-1 rounded text-sm">
                        {pose.spaceRequired}
                      </span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-gray-400 text-sm font-semibold mb-2">Genres:</p>
                    <div className="flex flex-wrap gap-2">
                      {pose.genre.map((g, idx) => (
                        <span key={idx} className="bg-slate-800 text-gray-200 px-3 py-1 rounded text-sm capitalize">
                          {g}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold text-white mb-3">Posing Tips</h3>
                      <ul className="space-y-2">
                        {pose.tips.slice(0, 4).map((tip, i) => (
                          <li key={i} className="text-gray-300 flex gap-2 text-sm">
                            <span className="text-blue-400">•</span>
                            <span>{tip}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-white mb-3">Focus Points</h3>
                      <ul className="space-y-2">
                        {pose.focusPoints?.slice(0, 3).map((point, i) => (
                          <li key={i} className="text-gray-300 flex gap-2 text-sm">
                            <span className="text-green-400">✓</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {pose.flatteningTips && pose.flatteningTips.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-slate-600">
                      <h3 className="text-sm font-semibold text-yellow-400 mb-2">⭐ Flattering Tips</h3>
                      <div className="flex flex-wrap gap-2">
                        {pose.flatteningTips.slice(0, 3).map((tip, i) => (
                          <span key={i} className="text-gray-300 text-xs bg-slate-800 px-2 py-1 rounded">
                            {tip}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Genre-Specific Guides */}
        <div className="page-break">
          <h2 className="text-2xl font-bold text-white mb-6">Genre Photography Guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(GENRE_GUIDES).map(([genre, guide]: any) => (
              <div key={genre} className="bg-slate-700 rounded-lg p-6 border border-slate-600">
                <h3 className="text-xl font-semibold text-white mb-2 capitalize">{genre}</h3>
                <p className="text-gray-300 text-sm mb-4">{guide.description}</p>
                
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-gray-400 font-semibold">Ideal Distance:</p>
                    <p className="text-white">{guide.idealDistance}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 font-semibold">Ideal Lens:</p>
                    <p className="text-white">{guide.idealLens}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 font-semibold">Lighting Style:</p>
                    <p className="text-white">{guide.lightingStyle}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 font-semibold">Background:</p>
                    <p className="text-white">{guide.backgrounds}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 font-semibold">Space Friendly:</p>
                    <p className="text-white">{guide.spaceFriendly ? '✓ Yes' : '✗ Needs more space'}</p>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-slate-600">
                  <p className="text-gray-400 font-semibold text-sm mb-2">Tips:</p>
                  <ul className="space-y-1">
                    {guide.tips.slice(0, 3).map((tip: string, i: number) => (
                      <li key={i} className="text-gray-300 text-xs">• {tip}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Small Space Poses */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-white mb-6">Small Space Pose Strategy</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SMALL_SPACE_POSES.map((strategy, idx) => (
              <div key={idx} className="bg-cyan-900 bg-opacity-20 border border-cyan-700 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-white mb-2">{strategy.poseName}</h3>
                <p className="text-gray-300 mb-3">
                  <strong>Why:</strong> {strategy.reason}
                </p>
                <p className="text-gray-300 mb-3">
                  <strong>Examples:</strong> {strategy.examples.join(', ')}
                </p>
                <p className="text-cyan-300">
                  <strong>Benefit:</strong> {strategy.benefit}
                </p>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
