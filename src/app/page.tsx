'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Home() {
  const [selectedSection, setSelectedSection] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="bg-black bg-opacity-50 border-b border-slate-700">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <h1 className="text-4xl font-bold text-white mb-2">
            📸 Home Studio Photography Guide
          </h1>
          <p className="text-gray-300">
            Complete guide for Canon 550D home studio setup with apartment space constraints
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          <div className="bg-slate-700 rounded-lg p-6 border border-slate-600">
            <div className="text-3xl mb-2">📷</div>
            <h3 className="text-white font-semibold mb-2">Camera</h3>
            <p className="text-gray-300 text-sm">Canon EOS 550D (T2i)</p>
          </div>
          <div className="bg-slate-700 rounded-lg p-6 border border-slate-600">
            <div className="text-3xl mb-2">💡</div>
            <h3 className="text-white font-semibold mb-2">Lighting Setups</h3>
            <p className="text-gray-300 text-sm">559+ comprehensive guides</p>
          </div>
          <div className="bg-slate-700 rounded-lg p-6 border border-slate-600">
            <div className="text-3xl mb-2">🎭</div>
            <h3 className="text-white font-semibold mb-2">Poses</h3>
            <p className="text-gray-300 text-sm">Photography genres & techniques</p>
          </div>
          <div className="bg-slate-700 rounded-lg p-6 border border-slate-600">
            <div className="text-3xl mb-2">🎨</div>
            <h3 className="text-white font-semibold mb-2">Backgrounds</h3>
            <p className="text-gray-300 text-sm">Business & post-processing</p>
          </div>
        </div>

        {/* Main Navigation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {/* Equipment Assessment */}
          <Link href="/equipment">
            <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-lg p-8 cursor-pointer hover:shadow-lg transition-shadow border border-blue-700">
              <div className="text-5xl mb-4">⚙️</div>
              <h2 className="text-2xl font-bold text-white mb-3">Equipment Assessment</h2>
              <p className="text-blue-100 mb-4">
                Learn about Canon 550D specs, recommended lenses, and essential accessories for home studio work.
              </p>
              <div className="flex items-center text-blue-200">
                <span>View Equipment Guide</span>
                <span className="ml-2">→</span>
              </div>
            </div>
          </Link>

          {/* Portfolio Shoot Planner */}
          <Link href="/shoot-planner">
            <div className="bg-gradient-to-br from-purple-900 to-purple-800 rounded-lg p-8 cursor-pointer hover:shadow-lg transition-shadow border border-purple-700">
              <div className="text-5xl mb-4">📋</div>
              <h2 className="text-2xl font-bold text-white mb-3">Portfolio Shoot Planner</h2>
              <p className="text-purple-100 mb-4">
                Plan your shoots with lighting, backgrounds, poses, and space configurations tailored to your apartment.
              </p>
              <div className="flex items-center text-purple-200">
                <span>Create Shoot Plan</span>
                <span className="ml-2">→</span>
              </div>
            </div>
          </Link>

          {/* Lighting Guides */}
          <Link href="/lighting">
            <div className="bg-gradient-to-br from-amber-900 to-amber-800 rounded-lg p-8 cursor-pointer hover:shadow-lg transition-shadow border border-amber-700">
              <div className="text-5xl mb-4">💡</div>
              <h2 className="text-2xl font-bold text-white mb-3">Lighting Setups</h2>
              <p className="text-amber-100 mb-4">
                Master 12+ lighting configurations from natural light to ring light to multi-light setups.
              </p>
              <div className="flex items-center text-amber-200">
                <span>Explore Lighting</span>
                <span className="ml-2">→</span>
              </div>
            </div>
          </Link>

          {/* Poses & Posing */}
          <Link href="/poses">
            <div className="bg-gradient-to-br from-pink-900 to-pink-800 rounded-lg p-8 cursor-pointer hover:shadow-lg transition-shadow border border-pink-700">
              <div className="text-5xl mb-4">🎭</div>
              <h2 className="text-2xl font-bold text-white mb-3">Poses & Posing Guide</h2>
              <p className="text-pink-100 mb-4">
                Learn flattering poses for portraits, couples, products, and self-portraits optimized for apartments.
              </p>
              <div className="flex items-center text-pink-200">
                <span>Browse Poses</span>
                <span className="ml-2">→</span>
              </div>
            </div>
          </Link>

          {/* Backgrounds & Backdrops */}
          <Link href="/backgrounds">
            <div className="bg-gradient-to-br from-green-900 to-green-800 rounded-lg p-8 cursor-pointer hover:shadow-lg transition-shadow border border-green-700">
              <div className="text-5xl mb-4">🎨</div>
              <h2 className="text-2xl font-bold text-white mb-3">Backgrounds & Backdrops</h2>
              <p className="text-green-100 mb-4">
                Explore professional and DIY backdrop options that fit your apartment space.
              </p>
              <div className="flex items-center text-green-200">
                <span>View Backdrops</span>
                <span className="ml-2">→</span>
              </div>
            </div>
          </Link>

          {/* Space Planning */}
          <Link href="/space-planning">
            <div className="bg-gradient-to-br from-cyan-900 to-cyan-800 rounded-lg p-8 cursor-pointer hover:shadow-lg transition-shadow border border-cyan-700">
              <div className="text-5xl mb-4">📐</div>
              <h2 className="text-2xl font-bold text-white mb-3">Space Planning</h2>
              <p className="text-cyan-100 mb-4">
                Optimize your apartment layout for photography with practical tips and solutions.
              </p>
              <div className="flex items-center text-cyan-200">
                <span>Plan Your Space</span>
                <span className="ml-2">→</span>
              </div>
            </div>
          </Link>
        </div>

        {/* Tools Section */}
        <h2 className="text-2xl font-bold text-white mb-6">📱 Shooting Tools</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
          <Link href="/checklist">
            <div className="bg-slate-700 rounded-lg p-4 border border-slate-600 hover:border-green-500 transition cursor-pointer">
              <div className="text-2xl mb-1">✅</div>
              <h3 className="text-white font-semibold text-sm mb-1">Pre-Shoot Checklist</h3>
              <p className="text-gray-400 text-xs">Make sure everything is ready</p>
            </div>
          </Link>
          <Link href="/timer">
            <div className="bg-slate-700 rounded-lg p-4 border border-slate-600 hover:border-blue-500 transition cursor-pointer">
              <div className="text-2xl mb-1">⏱️</div>
              <h3 className="text-white font-semibold text-sm mb-1">Shoot Timer</h3>
              <p className="text-gray-400 text-xs">Countdown for self-portraits</p>
            </div>
          </Link>
          <Link href="/budget">
            <div className="bg-slate-700 rounded-lg p-4 border border-slate-600 hover:border-yellow-500 transition cursor-pointer">
              <div className="text-2xl mb-1">💰</div>
              <h3 className="text-white font-semibold text-sm mb-1">Budget Calculator</h3>
              <p className="text-gray-400 text-xs">Track equipment purchases</p>
            </div>
          </Link>
          <Link href="/quick-ref">
            <div className="bg-slate-700 rounded-lg p-4 border border-slate-600 hover:border-purple-500 transition cursor-pointer">
              <div className="text-2xl mb-1">📋</div>
              <h3 className="text-white font-semibold text-sm mb-1">Quick Reference</h3>
              <p className="text-gray-400 text-xs">Printable camera settings</p>
            </div>
          </Link>
          <Link href="/shot-lists">
            <div className="bg-slate-700 rounded-lg p-4 border border-slate-600 hover:border-indigo-500 transition cursor-pointer">
              <div className="text-2xl mb-1">📝</div>
              <h3 className="text-white font-semibold text-sm mb-1">Shot Lists</h3>
              <p className="text-gray-400 text-xs">Templates for every session</p>
            </div>
          </Link>
          <Link href="/social">
            <div className="bg-slate-700 rounded-lg p-4 border border-slate-600 hover:border-pink-500 transition cursor-pointer">
              <div className="text-2xl mb-1">📱</div>
              <h3 className="text-white font-semibold text-sm mb-1">Social Templates</h3>
              <p className="text-gray-400 text-xs">Crop guides for platforms</p>
            </div>
          </Link>
          <Link href="/print-calc">
            <div className="bg-slate-700 rounded-lg p-4 border border-slate-600 hover:border-cyan-500 transition cursor-pointer">
              <div className="text-2xl mb-1">🖨️</div>
              <h3 className="text-white font-semibold text-sm mb-1">Print Calculator</h3>
              <p className="text-gray-400 text-xs">Optimal print sizes</p>
            </div>
          </Link>
          <Link href="/troubleshoot">
            <div className="bg-slate-700 rounded-lg p-4 border border-slate-600 hover:border-red-500 transition cursor-pointer">
              <div className="text-2xl mb-1">🔧</div>
              <h3 className="text-white font-semibold text-sm mb-1">Troubleshooting</h3>
              <p className="text-gray-400 text-xs">Fix common problems</p>
            </div>
          </Link>
        </div>

        {/* Utility Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Link href="/notes">
            <div className="bg-slate-800 rounded-lg p-4 border border-slate-700 hover:border-amber-500 transition cursor-pointer flex items-center gap-4">
              <div className="text-3xl">📓</div>
              <div>
                <h3 className="text-white font-semibold">Session Notes</h3>
                <p className="text-gray-400 text-sm">Log what worked</p>
              </div>
            </div>
          </Link>
          <Link href="/backup">
            <div className="bg-slate-800 rounded-lg p-4 border border-slate-700 hover:border-emerald-500 transition cursor-pointer flex items-center gap-4">
              <div className="text-3xl">💾</div>
              <div>
                <h3 className="text-white font-semibold">Export/Import</h3>
                <p className="text-gray-400 text-sm">Backup your data</p>
              </div>
            </div>
          </Link>
          <Link href="/release">
            <div className="bg-slate-800 rounded-lg p-4 border border-slate-700 hover:border-violet-500 transition cursor-pointer flex items-center gap-4">
              <div className="text-3xl">📄</div>
              <div>
                <h3 className="text-white font-semibold">Model Release</h3>
                <p className="text-gray-400 text-sm">Generate release forms</p>
              </div>
            </div>
          </Link>
        </div>

        {/* New Features Row */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
          <Link href="/daylight">
            <div className="bg-gradient-to-br from-orange-900/50 to-yellow-900/50 rounded-lg p-4 border border-orange-800 hover:border-orange-500 transition cursor-pointer text-center">
              <div className="text-2xl mb-1">🌤️</div>
              <h3 className="text-white font-semibold text-sm">Daylight</h3>
              <p className="text-gray-400 text-xs">Golden hour times</p>
            </div>
          </Link>
          <Link href="/maintenance">
            <div className="bg-gradient-to-br from-blue-900/50 to-cyan-900/50 rounded-lg p-4 border border-blue-800 hover:border-blue-500 transition cursor-pointer text-center">
              <div className="text-2xl mb-1">💧</div>
              <h3 className="text-white font-semibold text-sm">Maintenance</h3>
              <p className="text-gray-400 text-xs">Gear care reminders</p>
            </div>
          </Link>
          <Link href="/resources">
            <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 rounded-lg p-4 border border-purple-800 hover:border-purple-500 transition cursor-pointer text-center">
              <div className="text-2xl mb-1">🔗</div>
              <h3 className="text-white font-semibold text-sm">Resources</h3>
              <p className="text-gray-400 text-xs">Learning links</p>
            </div>
          </Link>
          <Link href="/search">
            <div className="bg-gradient-to-br from-green-900/50 to-emerald-900/50 rounded-lg p-4 border border-green-800 hover:border-green-500 transition cursor-pointer text-center">
              <div className="text-2xl mb-1">🔍</div>
              <h3 className="text-white font-semibold text-sm">Search</h3>
              <p className="text-gray-400 text-xs">Find anything</p>
            </div>
          </Link>
          <Link href="/favorites">
            <div className="bg-gradient-to-br from-yellow-900/50 to-amber-900/50 rounded-lg p-4 border border-yellow-800 hover:border-yellow-500 transition cursor-pointer text-center">
              <div className="text-2xl mb-1">⭐</div>
              <h3 className="text-white font-semibold text-sm">Favorites</h3>
              <p className="text-gray-400 text-xs">Bookmarked items</p>
            </div>
          </Link>
          <Link href="/stats">
            <div className="bg-gradient-to-br from-indigo-900/50 to-violet-900/50 rounded-lg p-4 border border-indigo-800 hover:border-indigo-500 transition cursor-pointer text-center">
              <div className="text-2xl mb-1">📊</div>
              <h3 className="text-white font-semibold text-sm">Stats</h3>
              <p className="text-gray-400 text-xs">Track progress</p>
            </div>
          </Link>
        </div>

        {/* Gallery Link */}
        <Link href="/gallery">
          <div className="bg-gradient-to-r from-pink-900 via-purple-900 to-blue-900 rounded-lg p-8 mb-12 cursor-pointer hover:shadow-lg transition border border-purple-700">
            <div className="flex items-center gap-6">
              <div className="text-6xl">🎨</div>
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">Before/After Gallery</h2>
                <p className="text-purple-200">Learn editing techniques with step-by-step tutorials for portrait and product photos</p>
              </div>
              <div className="ml-auto text-white text-3xl">→</div>
            </div>
          </div>
        </Link>

        {/* Features Section */}
        <section className="bg-slate-700 rounded-lg p-8 border border-slate-600 mb-12">
          <h2 className="text-2xl font-bold text-white mb-6">App Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex gap-4">
              <div className="text-2xl">✓</div>
              <div>
                <h3 className="text-white font-semibold mb-1">Canon 550D Specifications</h3>
                <p className="text-gray-300 text-sm">Complete specs, ISO range, autofocus capabilities, and best practices for your camera</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-2xl">✓</div>
              <div>
                <h3 className="text-white font-semibold mb-1">Lens Recommendations</h3>
                <p className="text-gray-300 text-sm">Curated list of compatible lenses with use cases and price ranges</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-2xl">✓</div>
              <div>
                <h3 className="text-white font-semibold mb-1">Apartment-Optimized Setup</h3>
                <p className="text-gray-300 text-sm">Solutions for studio, one-bed, and two-bed apartments</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-2xl">✓</div>
              <div>
                <h3 className="text-white font-semibold mb-1">DIY Backdrop Guides</h3>
                <p className="text-gray-300 text-sm">Step-by-step instructions for professional backdrops on a budget</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-2xl">✓</div>
              <div>
                <h3 className="text-white font-semibold mb-1">Pose Library</h3>
                <p className="text-gray-300 text-sm">Genre-specific poses with flattering tips and space requirements</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-2xl">✓</div>
              <div>
                <h3 className="text-white font-semibold mb-1">Lighting Tutorials</h3>
                <p className="text-gray-300 text-sm">From natural light to multi-light setups with placement guides</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-2xl">✓</div>
              <div>
                <h3 className="text-white font-semibold mb-1">Shoot Planning</h3>
                <p className="text-gray-300 text-sm">Organize shoots by genre, select poses, lighting, and backgrounds</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-2xl">✓</div>
              <div>
                <h3 className="text-white font-semibold mb-1">Budget Tiers</h3>
                <p className="text-gray-300 text-sm">Equipment recommendations from free to intermediate setups</p>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Start Section */}
        <section className="bg-slate-700 rounded-lg p-8 border border-slate-600">
          <h2 className="text-2xl font-bold text-white mb-6">Quick Start Guide</h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="bg-blue-600 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold">1</span>
              </div>
              <div>
                <h3 className="text-white font-semibold">Review Equipment</h3>
                <p className="text-gray-300 text-sm">Check what you have and what you might need for your setup</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-blue-600 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold">2</span>
              </div>
              <div>
                <h3 className="text-white font-semibold">Plan Your Space</h3>
                <p className="text-gray-300 text-sm">Define your apartment size and natural light conditions</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-blue-600 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold">3</span>
              </div>
              <div>
                <h3 className="text-white font-semibold">Choose a Genre</h3>
                <p className="text-gray-300 text-sm">Pick portrait, product, couple, or lifestyle photography</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-blue-600 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold">4</span>
              </div>
              <div>
                <h3 className="text-white font-semibold">Create a Shoot Plan</h3>
                <p className="text-gray-300 text-sm">Select lighting, backgrounds, and poses for your session</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-blue-600 rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold">5</span>
              </div>
              <div>
                <h3 className="text-white font-semibold">Shoot & Review</h3>
                <p className="text-gray-300 text-sm">Follow your plan and take amazing photos in your home studio</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-black bg-opacity-50 border-t border-slate-700 mt-16">
        <div className="max-w-6xl mx-auto px-4 py-8 text-center text-gray-400">
          <p>Home Studio Photography Guide © 2024</p>
          <p className="text-sm mt-2">Optimized for Canon 550D in home apartments</p>
        </div>
      </footer>
    </div>
  );
}
