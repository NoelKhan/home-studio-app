'use client';

import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';

interface ShootLog {
  id: string;
  date: string;
  duration: number; // minutes
  type: string;
  rating: number;
  notes: string;
}

interface Stats {
  totalShoots: number;
  totalHours: number;
  averageRating: number;
  shootsByType: Record<string, number>;
  shootsByMonth: Record<string, number>;
  currentStreak: number;
  longestStreak: number;
  lastShoot: string | null;
}

const SHOOT_TYPES = ['Portrait', 'Product', 'Self-Portrait', 'Headshot', 'Creative', 'Practice', 'Other'];

export default function StatsPage() {
  const [shoots, setShoots] = useState<ShootLog[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newShoot, setNewShoot] = useState({
    date: new Date().toISOString().split('T')[0],
    duration: 60,
    type: 'Portrait',
    rating: 3,
    notes: ''
  });

  useEffect(() => {
    const saved = localStorage.getItem('home-studio-shoot-logs');
    if (saved) {
      setShoots(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('home-studio-shoot-logs', JSON.stringify(shoots));
  }, [shoots]);

  const calculateStats = (): Stats => {
    const totalShoots = shoots.length;
    const totalMinutes = shoots.reduce((sum, s) => sum + s.duration, 0);
    const totalHours = Math.round(totalMinutes / 60 * 10) / 10;
    const averageRating = shoots.length > 0 
      ? Math.round(shoots.reduce((sum, s) => sum + s.rating, 0) / shoots.length * 10) / 10 
      : 0;

    const shootsByType: Record<string, number> = {};
    const shootsByMonth: Record<string, number> = {};
    
    shoots.forEach(shoot => {
      shootsByType[shoot.type] = (shootsByType[shoot.type] || 0) + 1;
      const month = shoot.date.substring(0, 7);
      shootsByMonth[month] = (shootsByMonth[month] || 0) + 1;
    });

    // Calculate streak
    const sortedDates = [...new Set(shoots.map(s => s.date))].sort().reverse();
    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;
    
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
    
    if (sortedDates[0] === today || sortedDates[0] === yesterday) {
      currentStreak = 1;
      for (let i = 1; i < sortedDates.length; i++) {
        const current = new Date(sortedDates[i - 1]);
        const prev = new Date(sortedDates[i]);
        const diff = (current.getTime() - prev.getTime()) / 86400000;
        if (diff <= 1) {
          currentStreak++;
        } else {
          break;
        }
      }
    }

    // Longest streak
    for (let i = 0; i < sortedDates.length; i++) {
      if (i === 0) {
        tempStreak = 1;
      } else {
        const current = new Date(sortedDates[i - 1]);
        const prev = new Date(sortedDates[i]);
        const diff = (current.getTime() - prev.getTime()) / 86400000;
        if (diff <= 1) {
          tempStreak++;
        } else {
          longestStreak = Math.max(longestStreak, tempStreak);
          tempStreak = 1;
        }
      }
    }
    longestStreak = Math.max(longestStreak, tempStreak);

    return {
      totalShoots,
      totalHours,
      averageRating,
      shootsByType,
      shootsByMonth,
      currentStreak,
      longestStreak,
      lastShoot: sortedDates[0] || null
    };
  };

  const stats = calculateStats();

  const addShoot = () => {
    const shoot: ShootLog = {
      id: Date.now().toString(),
      ...newShoot
    };
    setShoots([shoot, ...shoots]);
    setNewShoot({
      date: new Date().toISOString().split('T')[0],
      duration: 60,
      type: 'Portrait',
      rating: 3,
      notes: ''
    });
    setShowAddModal(false);
  };

  const deleteShoot = (id: string) => {
    if (confirm('Delete this shoot log?')) {
      setShoots(shoots.filter(s => s.id !== id));
    }
  };

  // Get last 6 months for chart
  const last6Months = Array.from({ length: 6 }, (_, i) => {
    const d = new Date();
    d.setMonth(d.getMonth() - i);
    return d.toISOString().substring(0, 7);
  }).reverse();

  const maxMonthShoots = Math.max(...last6Months.map(m => stats.shootsByMonth[m] || 0), 1);

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">📊 Stats Dashboard</h1>
            <p className="text-gray-400">Track your photography practice and progress</p>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-medium"
          >
            + Log Shoot
          </button>
        </div>

        {/* Main Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-blue-900 to-blue-800 rounded-xl p-4 text-center">
            <p className="text-4xl font-bold">{stats.totalShoots}</p>
            <p className="text-sm text-blue-200">Total Shoots</p>
          </div>
          <div className="bg-gradient-to-br from-green-900 to-green-800 rounded-xl p-4 text-center">
            <p className="text-4xl font-bold">{stats.totalHours}</p>
            <p className="text-sm text-green-200">Hours Practiced</p>
          </div>
          <div className="bg-gradient-to-br from-yellow-900 to-yellow-800 rounded-xl p-4 text-center">
            <p className="text-4xl font-bold">{stats.averageRating || '-'}</p>
            <p className="text-sm text-yellow-200">Avg Rating</p>
          </div>
          <div className="bg-gradient-to-br from-purple-900 to-purple-800 rounded-xl p-4 text-center">
            <p className="text-4xl font-bold">{stats.currentStreak}</p>
            <p className="text-sm text-purple-200">Day Streak 🔥</p>
          </div>
        </div>

        {/* Monthly Chart */}
        <div className="bg-gray-800 rounded-xl p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">📅 Shoots by Month</h2>
          <div className="flex items-end justify-between gap-2 h-32">
            {last6Months.map(month => {
              const count = stats.shootsByMonth[month] || 0;
              const height = (count / maxMonthShoots) * 100;
              const [year, m] = month.split('-');
              const monthName = new Date(parseInt(year), parseInt(m) - 1).toLocaleString('default', { month: 'short' });
              return (
                <div key={month} className="flex-1 flex flex-col items-center">
                  <div className="w-full flex flex-col items-center justify-end h-24">
                    <span className="text-xs text-gray-400 mb-1">{count}</span>
                    <div 
                      className="w-full bg-blue-600 rounded-t"
                      style={{ height: `${Math.max(height, 4)}%` }}
                    />
                  </div>
                  <span className="text-xs text-gray-400 mt-2">{monthName}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Shoots by Type */}
        <div className="bg-gray-800 rounded-xl p-6 mb-6">
          <h2 className="text-lg font-semibold mb-4">📸 Shoots by Type</h2>
          {Object.keys(stats.shootsByType).length > 0 ? (
            <div className="space-y-3">
              {Object.entries(stats.shootsByType)
                .sort(([,a], [,b]) => b - a)
                .map(([type, count]) => {
                  const percent = (count / stats.totalShoots) * 100;
                  return (
                    <div key={type}>
                      <div className="flex justify-between text-sm mb-1">
                        <span>{type}</span>
                        <span className="text-gray-400">{count} ({Math.round(percent)}%)</span>
                      </div>
                      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-green-500"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
            </div>
          ) : (
            <p className="text-gray-400 text-center py-4">No shoots logged yet</p>
          )}
        </div>

        {/* Add Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
            <div className="bg-gray-800 rounded-xl p-6 max-w-md w-full">
              <h2 className="text-xl font-semibold mb-4">Log a Shoot</h2>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Date</label>
                    <input
                      type="date"
                      value={newShoot.date}
                      onChange={(e) => setNewShoot({...newShoot, date: e.target.value})}
                      className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Duration (minutes)</label>
                    <input
                      type="number"
                      value={newShoot.duration}
                      onChange={(e) => setNewShoot({...newShoot, duration: parseInt(e.target.value) || 0})}
                      className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Type</label>
                  <select
                    value={newShoot.type}
                    onChange={(e) => setNewShoot({...newShoot, type: e.target.value})}
                    className="w-full bg-gray-700 rounded-lg px-4 py-2"
                  >
                    {SHOOT_TYPES.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Rating</label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewShoot({...newShoot, rating: star})}
                        className={`text-2xl ${star <= newShoot.rating ? 'text-yellow-400' : 'text-gray-600'}`}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Notes (optional)</label>
                  <textarea
                    value={newShoot.notes}
                    onChange={(e) => setNewShoot({...newShoot, notes: e.target.value})}
                    className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    rows={2}
                    placeholder="What did you work on?"
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={addShoot} className="flex-1 bg-blue-600 hover:bg-blue-700 py-2 rounded-lg font-medium">
                  Log Shoot
                </button>
                <button onClick={() => setShowAddModal(false)} className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Recent Shoots */}
        <div className="bg-gray-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4">🕐 Recent Shoots</h2>
          {shoots.length > 0 ? (
            <div className="space-y-3">
              {shoots.slice(0, 10).map(shoot => (
                <div key={shoot.id} className="flex items-center justify-between bg-gray-700 rounded-lg p-3">
                  <div className="flex items-center gap-4">
                    <div>
                      <p className="font-medium">{shoot.type}</p>
                      <p className="text-sm text-gray-400">{shoot.date} • {shoot.duration} min</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-yellow-400">{'★'.repeat(shoot.rating)}{'☆'.repeat(5-shoot.rating)}</span>
                    <button
                      onClick={() => deleteShoot(shoot.id)}
                      className="text-gray-500 hover:text-red-400"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-400 text-center py-8">
              No shoots logged yet. Start tracking your practice!
            </p>
          )}
        </div>

        {/* Achievements */}
        <div className="mt-6 bg-gray-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4">🏆 Achievements</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div className={`p-3 rounded-lg text-center ${stats.totalShoots >= 1 ? 'bg-yellow-900/50' : 'bg-gray-700 opacity-50'}`}>
              <p className="text-2xl mb-1">📸</p>
              <p className="text-xs">First Shoot</p>
            </div>
            <div className={`p-3 rounded-lg text-center ${stats.totalShoots >= 10 ? 'bg-yellow-900/50' : 'bg-gray-700 opacity-50'}`}>
              <p className="text-2xl mb-1">🔟</p>
              <p className="text-xs">10 Shoots</p>
            </div>
            <div className={`p-3 rounded-lg text-center ${stats.totalHours >= 10 ? 'bg-yellow-900/50' : 'bg-gray-700 opacity-50'}`}>
              <p className="text-2xl mb-1">⏱️</p>
              <p className="text-xs">10 Hours</p>
            </div>
            <div className={`p-3 rounded-lg text-center ${stats.currentStreak >= 7 ? 'bg-yellow-900/50' : 'bg-gray-700 opacity-50'}`}>
              <p className="text-2xl mb-1">🔥</p>
              <p className="text-xs">7 Day Streak</p>
            </div>
            <div className={`p-3 rounded-lg text-center ${stats.totalShoots >= 50 ? 'bg-yellow-900/50' : 'bg-gray-700 opacity-50'}`}>
              <p className="text-2xl mb-1">💯</p>
              <p className="text-xs">50 Shoots</p>
            </div>
            <div className={`p-3 rounded-lg text-center ${stats.totalHours >= 50 ? 'bg-yellow-900/50' : 'bg-gray-700 opacity-50'}`}>
              <p className="text-2xl mb-1">🎯</p>
              <p className="text-xs">50 Hours</p>
            </div>
            <div className={`p-3 rounded-lg text-center ${stats.longestStreak >= 30 ? 'bg-yellow-900/50' : 'bg-gray-700 opacity-50'}`}>
              <p className="text-2xl mb-1">📅</p>
              <p className="text-xs">30 Day Streak</p>
            </div>
            <div className={`p-3 rounded-lg text-center ${stats.averageRating >= 4.5 ? 'bg-yellow-900/50' : 'bg-gray-700 opacity-50'}`}>
              <p className="text-2xl mb-1">⭐</p>
              <p className="text-xs">4.5+ Avg Rating</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
