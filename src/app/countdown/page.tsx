'use client';

import { useState, useEffect, useCallback } from 'react';
import Navigation from '@/components/Navigation';

interface CountdownEvent {
  id: string;
  name: string;
  date: string;
  notes: string;
}

export default function CountdownPage() {
  const [events, setEvents] = useState<CountdownEvent[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', date: '', notes: '' });
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const saved = localStorage.getItem('home-studio-countdowns');
    if (saved) setEvents(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('home-studio-countdowns', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const addEvent = () => {
    if (!formData.name || !formData.date) return;
    const newEvent: CountdownEvent = {
      id: Date.now().toString(),
      ...formData
    };
    setEvents([...events, newEvent].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()));
    setFormData({ name: '', date: '', notes: '' });
    setShowForm(false);
  };

  const deleteEvent = (id: string) => {
    setEvents(events.filter(e => e.id !== id));
  };

  const getTimeUntil = useCallback((targetDate: string) => {
    const target = new Date(targetDate);
    const diff = target.getTime() - now.getTime();
    
    if (diff < 0) {
      return { passed: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    return { passed: false, days, hours, minutes, seconds };
  }, [now]);

  const upcomingEvents = events.filter(e => !getTimeUntil(e.date).passed);
  const pastEvents = events.filter(e => getTimeUntil(e.date).passed);

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">⏳ Shoot Countdown</h1>
            <p className="text-gray-400">Track upcoming photo sessions and deadlines</p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-medium"
          >
            + Add Event
          </button>
        </div>

        {/* Add Form Modal */}
        {showForm && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
            <div className="bg-gray-800 rounded-xl p-6 max-w-md w-full">
              <h2 className="text-xl font-semibold mb-4">Add Countdown</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Event Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    placeholder="e.g., Wedding Shoot"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Date & Time</label>
                  <input
                    type="datetime-local"
                    value={formData.date}
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                    className="w-full bg-gray-700 rounded-lg px-4 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Notes (optional)</label>
                  <textarea
                    value={formData.notes}
                    onChange={(e) => setFormData({...formData, notes: e.target.value})}
                    className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    rows={2}
                    placeholder="Location, client info, gear needed..."
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={addEvent} className="flex-1 bg-blue-600 hover:bg-blue-700 py-2 rounded-lg font-medium">
                  Add Event
                </button>
                <button onClick={() => setShowForm(false)} className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Upcoming Events */}
        {upcomingEvents.length > 0 ? (
          <div className="space-y-4 mb-8">
            {upcomingEvents.map(event => {
              const time = getTimeUntil(event.date);
              const isUrgent = time.days < 3;
              const isToday = time.days === 0;
              
              return (
                <div 
                  key={event.id} 
                  className={`rounded-xl p-6 ${
                    isToday ? 'bg-red-900/30 border border-red-800' :
                    isUrgent ? 'bg-yellow-900/30 border border-yellow-800' :
                    'bg-gray-800'
                  }`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold">{event.name}</h3>
                      <p className="text-gray-400 text-sm">
                        {new Date(event.date).toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                    <button
                      onClick={() => deleteEvent(event.id)}
                      className="text-gray-500 hover:text-red-400"
                    >
                      🗑️
                    </button>
                  </div>

                  {/* Countdown Display */}
                  <div className="grid grid-cols-4 gap-4 mb-4">
                    <div className="bg-black/30 rounded-lg p-4 text-center">
                      <p className="text-3xl font-bold font-mono">{time.days}</p>
                      <p className="text-xs text-gray-400">days</p>
                    </div>
                    <div className="bg-black/30 rounded-lg p-4 text-center">
                      <p className="text-3xl font-bold font-mono">{time.hours}</p>
                      <p className="text-xs text-gray-400">hours</p>
                    </div>
                    <div className="bg-black/30 rounded-lg p-4 text-center">
                      <p className="text-3xl font-bold font-mono">{time.minutes}</p>
                      <p className="text-xs text-gray-400">min</p>
                    </div>
                    <div className="bg-black/30 rounded-lg p-4 text-center">
                      <p className="text-3xl font-bold font-mono">{time.seconds}</p>
                      <p className="text-xs text-gray-400">sec</p>
                    </div>
                  </div>

                  {event.notes && (
                    <p className="text-sm text-gray-400 border-t border-gray-700 pt-3">{event.notes}</p>
                  )}

                  {isToday && (
                    <div className="mt-3 text-center">
                      <span className="bg-red-600 px-4 py-1 rounded-full text-sm animate-pulse">
                        🚨 TODAY!
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-gray-800 rounded-xl p-8 text-center mb-8">
            <p className="text-gray-400 mb-2">No upcoming events</p>
            <p className="text-gray-500 text-sm">Add your next photo session to start the countdown!</p>
          </div>
        )}

        {/* Past Events */}
        {pastEvents.length > 0 && (
          <div>
            <h2 className="text-lg font-semibold text-gray-400 mb-4">Past Events</h2>
            <div className="space-y-2">
              {pastEvents.map(event => (
                <div key={event.id} className="bg-gray-800/50 rounded-lg p-4 flex justify-between items-center">
                  <div>
                    <p className="font-medium text-gray-400">{event.name}</p>
                    <p className="text-sm text-gray-500">
                      {new Date(event.date).toLocaleDateString()}
                    </p>
                  </div>
                  <button
                    onClick={() => deleteEvent(event.id)}
                    className="text-gray-500 hover:text-red-400"
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Add Suggestions */}
        <div className="mt-8 bg-gray-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4">💡 Use Countdowns For</h2>
          <div className="grid gap-2 md:grid-cols-2 text-sm text-gray-400">
            <p>📸 Photo shoot appointments</p>
            <p>📅 Client delivery deadlines</p>
            <p>🎓 Photography workshop dates</p>
            <p>🌅 Sunrise/sunset golden hour shoots</p>
            <p>📦 Equipment rental returns</p>
            <p>🎭 Special event coverage</p>
          </div>
        </div>
      </div>
    </main>
  );
}
