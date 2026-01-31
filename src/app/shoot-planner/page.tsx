'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { POSE_DATABASE } from '@/data/poses';
import { LIGHTING_SETUPS } from '@/data/lighting';
import { BACKGROUND_OPTIONS } from '@/data/backgrounds';
import { ShootGenre } from '@/types';

const STORAGE_KEY = 'home-studio-shoot-plans';
const CURRENT_PLAN_KEY = 'home-studio-current-plan';

interface SavedPlan {
  id: string;
  title: string;
  genre: ShootGenre;
  selectedLighting: string;
  selectedBackground: string;
  selectedPoses: string[];
  notes: string;
  equipment: string[];
  apartmentSize: 'studio' | 'one-bed' | 'two-bed' | 'larger';
  createdAt: string;
  updatedAt: string;
}

export default function ShootPlannerPage() {
  const [shootPlan, setShootPlan] = useState({
    title: '',
    genre: 'portrait' as ShootGenre,
    selectedLighting: '',
    selectedBackground: '',
    selectedPoses: [] as string[],
    notes: '',
    equipment: [] as string[],
    apartmentSize: 'one-bed' as 'studio' | 'one-bed' | 'two-bed' | 'larger',
  });

  const [savedPlans, setSavedPlans] = useState<SavedPlan[]>([]);
  const [showSavedPlans, setShowSavedPlans] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  // Load saved plans and current plan from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setSavedPlans(JSON.parse(saved));
    }

    const currentPlan = localStorage.getItem(CURRENT_PLAN_KEY);
    if (currentPlan) {
      setShootPlan(JSON.parse(currentPlan));
    }
  }, []);

  // Auto-save current plan as user types
  useEffect(() => {
    if (shootPlan.title || shootPlan.selectedLighting || shootPlan.selectedBackground) {
      localStorage.setItem(CURRENT_PLAN_KEY, JSON.stringify(shootPlan));
    }
  }, [shootPlan]);

  const filteredPoses = POSE_DATABASE.filter(pose => 
    pose.genre.includes(shootPlan.genre)
  );

  const genres: ShootGenre[] = ['portrait', 'headshot', 'product', 'lifestyle', 'couple', 'self-portrait'];

  const handlePoseToggle = (poseId: string) => {
    setShootPlan(prev => ({
      ...prev,
      selectedPoses: prev.selectedPoses.includes(poseId)
        ? prev.selectedPoses.filter(id => id !== poseId)
        : [...prev.selectedPoses, poseId]
    }));
  };

  const handleSavePlan = () => {
    if (!shootPlan.title) {
      setSaveMessage('Please add a title first!');
      setTimeout(() => setSaveMessage(''), 3000);
      return;
    }

    const newPlan: SavedPlan = {
      ...shootPlan,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const updatedPlans = [...savedPlans, newPlan];
    setSavedPlans(updatedPlans);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPlans));
    setSaveMessage('Plan saved! ✓');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleLoadPlan = (plan: SavedPlan) => {
    setShootPlan({
      title: plan.title,
      genre: plan.genre,
      selectedLighting: plan.selectedLighting,
      selectedBackground: plan.selectedBackground,
      selectedPoses: plan.selectedPoses,
      notes: plan.notes,
      equipment: plan.equipment,
      apartmentSize: plan.apartmentSize,
    });
    setShowSavedPlans(false);
    setSaveMessage('Plan loaded! ✓');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleDeletePlan = (planId: string) => {
    const updatedPlans = savedPlans.filter(p => p.id !== planId);
    setSavedPlans(updatedPlans);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPlans));
  };

  const handleClearPlan = () => {
    setShootPlan({
      title: '',
      genre: 'portrait',
      selectedLighting: '',
      selectedBackground: '',
      selectedPoses: [],
      notes: '',
      equipment: [],
      apartmentSize: 'one-bed',
    });
    localStorage.removeItem(CURRENT_PLAN_KEY);
  };

  const handleExportPlan = () => {
    const plan = {
      ...shootPlan,
      selectedLightingDetails: LIGHTING_SETUPS.find(s => s.name === shootPlan.selectedLighting),
      selectedBackgroundDetails: BACKGROUND_OPTIONS.find(b => b.name === shootPlan.selectedBackground),
      selectedPosesDetails: POSE_DATABASE.filter(p => shootPlan.selectedPoses.includes(p.id))
    };
    
    const json = JSON.stringify(plan, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${shootPlan.title || 'shoot-plan'}.json`;
    a.click();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <header className="bg-black bg-opacity-50 border-b border-slate-700">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <Link href="/" className="text-blue-400 hover:text-blue-300 mb-4 inline-block">
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-bold text-white mb-2">📋 Portfolio Shoot Planner</h1>
          <p className="text-gray-300">Plan your next photoshoot with organized lighting, backgrounds, and poses</p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12 shoot-plan-printable">
        {/* Save Message */}
        {saveMessage && (
          <div className="fixed top-20 right-4 bg-green-600 text-white px-4 py-2 rounded shadow-lg z-50 animate-pulse">
            {saveMessage}
          </div>
        )}

        {/* Saved Plans Toggle */}
        <div className="mb-6 flex flex-wrap gap-4 print:hidden">
          <button
            onClick={() => setShowSavedPlans(!showSavedPlans)}
            className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded transition"
          >
            📁 {showSavedPlans ? 'Hide' : 'Show'} Saved Plans ({savedPlans.length})
          </button>
          <button
            onClick={handleClearPlan}
            className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded transition"
          >
            🔄 New Plan
          </button>
          <button
            onClick={handlePrint}
            className="bg-slate-700 hover:bg-slate-600 text-white px-4 py-2 rounded transition print-button"
          >
            🖨️ Print Plan
          </button>
        </div>

        {/* Saved Plans Panel */}
        {showSavedPlans && savedPlans.length > 0 && (
          <div className="mb-8 bg-slate-700 rounded-lg p-6 border border-slate-600 print:hidden">
            <h2 className="text-xl font-bold text-white mb-4">Saved Plans</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {savedPlans.map(plan => (
                <div key={plan.id} className="bg-slate-800 rounded p-4 border border-slate-600">
                  <h3 className="text-white font-semibold">{plan.title}</h3>
                  <p className="text-gray-400 text-sm capitalize">{plan.genre} • {plan.apartmentSize}</p>
                  <p className="text-gray-500 text-xs mt-1">
                    {new Date(plan.createdAt).toLocaleDateString()}
                  </p>
                  <div className="mt-3 flex gap-2">
                    <button
                      onClick={() => handleLoadPlan(plan)}
                      className="bg-blue-600 hover:bg-blue-500 text-white px-3 py-1 rounded text-sm"
                    >
                      Load
                    </button>
                    <button
                      onClick={() => handleDeletePlan(plan.id)}
                      className="bg-red-600 hover:bg-red-500 text-white px-3 py-1 rounded text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Planning Form */}
          <div className="lg:col-span-2 space-y-8">
            {/* Basic Info */}
            <div className="bg-slate-700 rounded-lg p-8 border border-slate-600">
              <h2 className="text-2xl font-bold text-white mb-6">Shoot Details</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-300 font-semibold mb-2">Shoot Title</label>
                  <input
                    type="text"
                    value={shootPlan.title}
                    onChange={(e) => setShootPlan(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="e.g., Spring Portrait Session"
                    className="w-full bg-slate-600 border border-slate-500 rounded px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 font-semibold mb-2">Genre</label>
                  <select
                    value={shootPlan.genre}
                    onChange={(e) => setShootPlan(prev => ({ ...prev, genre: e.target.value as ShootGenre }))}
                    className="w-full bg-slate-600 border border-slate-500 rounded px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                  >
                    {genres.map(g => (
                      <option key={g} value={g} className="capitalize">{g}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-gray-300 font-semibold mb-2">Apartment Size</label>
                  <select
                    value={shootPlan.apartmentSize}
                    onChange={(e) => setShootPlan(prev => ({ ...prev, apartmentSize: e.target.value as any }))}
                    className="w-full bg-slate-600 border border-slate-500 rounded px-4 py-2 text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="studio">Studio</option>
                    <option value="one-bed">One Bedroom</option>
                    <option value="two-bed">Two Bedroom</option>
                    <option value="larger">Larger</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-300 font-semibold mb-2">Notes</label>
                  <textarea
                    value={shootPlan.notes}
                    onChange={(e) => setShootPlan(prev => ({ ...prev, notes: e.target.value }))}
                    placeholder="Any additional notes or special requirements..."
                    rows={3}
                    className="w-full bg-slate-600 border border-slate-500 rounded px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Lighting Selection */}
            <div className="bg-slate-700 rounded-lg p-8 border border-slate-600">
              <h2 className="text-2xl font-bold text-white mb-6">Select Lighting Setup</h2>
              <div className="space-y-3">
                {LIGHTING_SETUPS.map((setup, idx) => (
                  <label key={idx} className="flex items-start gap-3 p-3 bg-slate-800 rounded hover:bg-slate-700 transition cursor-pointer">
                    <input
                      type="radio"
                      name="lighting"
                      value={setup.name}
                      checked={shootPlan.selectedLighting === setup.name}
                      onChange={(e) => setShootPlan(prev => ({ ...prev, selectedLighting: e.target.value }))}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <p className="text-white font-semibold">{setup.name}</p>
                      <p className="text-gray-400 text-sm">{setup.description}</p>
                      <p className="text-gray-400 text-xs mt-1">Difficulty: {setup.difficulty} • Space: {setup.spaceRequired}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Background Selection */}
            <div className="bg-slate-700 rounded-lg p-8 border border-slate-600">
              <h2 className="text-2xl font-bold text-white mb-6">Select Background</h2>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {BACKGROUND_OPTIONS.map((bg, idx) => (
                  <label key={idx} className="flex items-start gap-3 p-3 bg-slate-800 rounded hover:bg-slate-700 transition cursor-pointer">
                    <input
                      type="radio"
                      name="background"
                      value={bg.name}
                      checked={shootPlan.selectedBackground === bg.name}
                      onChange={(e) => setShootPlan(prev => ({ ...prev, selectedBackground: e.target.value }))}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <p className="text-white font-semibold">{bg.name}</p>
                      <p className="text-gray-400 text-sm">{bg.description}</p>
                      <p className="text-gray-400 text-xs mt-1">Cost: {bg.cost} • Space: {bg.spaceRequired}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Summary and Poses */}
          <div className="space-y-8">
            {/* Plan Summary */}
            <div className="bg-purple-900 bg-opacity-30 border border-purple-700 rounded-lg p-6 sticky top-4">
              <h2 className="text-xl font-bold text-white mb-4">Plan Summary</h2>
              
              <div className="space-y-3 text-sm">
                <div>
                  <p className="text-gray-400">Title</p>
                  <p className="text-white font-semibold">{shootPlan.title || '(Not set)'}</p>
                </div>
                <div>
                  <p className="text-gray-400">Genre</p>
                  <p className="text-white font-semibold capitalize">{shootPlan.genre}</p>
                </div>
                <div>
                  <p className="text-gray-400">Apartment Size</p>
                  <p className="text-white font-semibold capitalize">{shootPlan.apartmentSize}</p>
                </div>
                <div>
                  <p className="text-gray-400">Lighting</p>
                  <p className="text-blue-300 font-semibold">{shootPlan.selectedLighting || '(Not selected)'}</p>
                </div>
                <div>
                  <p className="text-gray-400">Background</p>
                  <p className="text-blue-300 font-semibold">{shootPlan.selectedBackground || '(Not selected)'}</p>
                </div>
                <div>
                  <p className="text-gray-400">Selected Poses</p>
                  <p className="text-white font-semibold">{shootPlan.selectedPoses.length}</p>
                </div>
              </div>

              <button
                onClick={handleSavePlan}
                className="w-full mb-2 bg-green-600 hover:bg-green-500 text-white font-bold py-2 px-4 rounded transition print:hidden"
              >
                💾 Save Plan
              </button>

              <button
                onClick={handleExportPlan}
                disabled={!shootPlan.title || !shootPlan.selectedLighting || !shootPlan.selectedBackground || shootPlan.selectedPoses.length === 0}
                className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-2 px-4 rounded transition print:hidden"
              >
                📥 Export JSON
              </button>
            </div>

            {/* Poses Selection */}
            <div className="bg-slate-700 rounded-lg p-6 border border-slate-600">
              <h2 className="text-xl font-bold text-white mb-4">Select Poses ({shootPlan.selectedPoses.length})</h2>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {filteredPoses.map(pose => (
                  <label key={pose.id} className="flex items-start gap-3 p-2 bg-slate-800 rounded hover:bg-slate-700 transition cursor-pointer">
                    <input
                      type="checkbox"
                      checked={shootPlan.selectedPoses.includes(pose.id)}
                      onChange={() => handlePoseToggle(pose.id)}
                      className="mt-1"
                    />
                    <div className="flex-1 text-sm">
                      <p className="text-white font-semibold">{pose.name}</p>
                      <p className="text-gray-400">{pose.description}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recommended Equipment */}
        {shootPlan.selectedLighting && (
          <div className="mt-8 bg-slate-700 rounded-lg p-8 border border-slate-600">
            <h2 className="text-2xl font-bold text-white mb-6">Recommended Equipment for This Shoot</h2>
            {LIGHTING_SETUPS.find(s => s.name === shootPlan.selectedLighting) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Lighting Equipment</h3>
                  <ul className="space-y-2">
                    {LIGHTING_SETUPS.find(s => s.name === shootPlan.selectedLighting)?.equipment.map((item, i) => (
                      <li key={i} className="text-gray-300">✓ {item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-3">Modifiers</h3>
                  <ul className="space-y-2">
                    {LIGHTING_SETUPS.find(s => s.name === shootPlan.selectedLighting)?.modifiers.map((item, i) => (
                      <li key={i} className="text-gray-300">✓ {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
