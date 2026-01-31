'use client';

import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';

type CategoryType = 'lens' | 'sensor' | 'body' | 'accessories' | 'storage';

interface MaintenanceTask {
  id: string;
  name: string;
  description: string;
  interval: number; // days
  lastDone: string | null;
  category: CategoryType;
}

const DEFAULT_TASKS: MaintenanceTask[] = [
  { id: '1', name: 'Clean lens front element', description: 'Use microfiber cloth and lens cleaner', interval: 7, lastDone: null, category: 'lens' },
  { id: '2', name: 'Clean lens rear element', description: 'Gentle cleaning of rear glass', interval: 30, lastDone: null, category: 'lens' },
  { id: '3', name: 'Check for lens fungus', description: 'Inspect elements with flashlight', interval: 90, lastDone: null, category: 'lens' },
  { id: '4', name: 'Sensor cleaning (blower)', description: 'Use rocket blower to remove dust', interval: 30, lastDone: null, category: 'sensor' },
  { id: '5', name: 'Sensor cleaning (wet)', description: 'Use sensor swabs for stubborn spots', interval: 180, lastDone: null, category: 'sensor' },
  { id: '6', name: 'Check sensor for dust', description: 'Take test shot of white wall at f/16', interval: 14, lastDone: null, category: 'sensor' },
  { id: '7', name: 'Clean camera body', description: 'Wipe down with slightly damp cloth', interval: 14, lastDone: null, category: 'body' },
  { id: '8', name: 'Check battery health', description: 'Full charge cycle, check capacity', interval: 90, lastDone: null, category: 'body' },
  { id: '9', name: 'Clean viewfinder', description: 'Clean eyepiece and internal mirror', interval: 30, lastDone: null, category: 'body' },
  { id: '10', name: 'Update firmware', description: 'Check Canon website for updates', interval: 90, lastDone: null, category: 'body' },
  { id: '11', name: 'Clean tripod', description: 'Wipe legs, check locks and head', interval: 60, lastDone: null, category: 'accessories' },
  { id: '12', name: 'Clean light modifiers', description: 'Dust softboxes, umbrellas, reflectors', interval: 30, lastDone: null, category: 'accessories' },
  { id: '13', name: 'Check cables/triggers', description: 'Test all cables and remote triggers', interval: 60, lastDone: null, category: 'accessories' },
  { id: '14', name: 'Backup photos', description: 'Ensure all photos are backed up', interval: 7, lastDone: null, category: 'storage' },
  { id: '15', name: 'Format memory cards', description: 'Format in camera after backup', interval: 30, lastDone: null, category: 'storage' },
  { id: '16', name: 'Check storage space', description: 'Ensure adequate space on drives', interval: 14, lastDone: null, category: 'storage' },
];

const CATEGORIES = [
  { id: 'all', label: 'All', emoji: '📋' },
  { id: 'lens', label: 'Lens', emoji: '🔍' },
  { id: 'sensor', label: 'Sensor', emoji: '📷' },
  { id: 'body', label: 'Body', emoji: '📸' },
  { id: 'accessories', label: 'Accessories', emoji: '🎒' },
  { id: 'storage', label: 'Storage', emoji: '💾' },
];

export default function MaintenancePage() {
  const [tasks, setTasks] = useState<MaintenanceTask[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTask, setNewTask] = useState<{ name: string; description: string; interval: number; category: CategoryType }>({ name: '', description: '', interval: 30, category: 'body' });

  useEffect(() => {
    const saved = localStorage.getItem('home-studio-maintenance');
    if (saved) {
      setTasks(JSON.parse(saved));
    } else {
      setTasks(DEFAULT_TASKS);
    }
  }, []);

  useEffect(() => {
    if (tasks.length > 0) {
      localStorage.setItem('home-studio-maintenance', JSON.stringify(tasks));
    }
  }, [tasks]);

  const markDone = (id: string) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, lastDone: new Date().toISOString().split('T')[0] } : task
    ));
  };

  const getDaysUntilDue = (task: MaintenanceTask) => {
    if (!task.lastDone) return 0; // Never done = due now
    const lastDate = new Date(task.lastDone);
    const dueDate = new Date(lastDate.getTime() + task.interval * 24 * 60 * 60 * 1000);
    const today = new Date();
    const diff = Math.ceil((dueDate.getTime() - today.getTime()) / (24 * 60 * 60 * 1000));
    return diff;
  };

  const getStatus = (task: MaintenanceTask) => {
    const days = getDaysUntilDue(task);
    if (days <= 0) return { status: 'overdue', color: 'text-red-400', bg: 'bg-red-900/30' };
    if (days <= 3) return { status: 'soon', color: 'text-yellow-400', bg: 'bg-yellow-900/30' };
    return { status: 'ok', color: 'text-green-400', bg: 'bg-green-900/30' };
  };

  const addTask = () => {
    if (!newTask.name) return;
    const task: MaintenanceTask = {
      id: Date.now().toString(),
      ...newTask,
      lastDone: null
    };
    setTasks([...tasks, task]);
    setNewTask({ name: '', description: '', interval: 30, category: 'body' });
    setShowAddForm(false);
  };

  const deleteTask = (id: string) => {
    if (confirm('Delete this maintenance task?')) {
      setTasks(tasks.filter(t => t.id !== id));
    }
  };

  const filteredTasks = selectedCategory === 'all' 
    ? tasks 
    : tasks.filter(t => t.category === selectedCategory);

  const sortedTasks = [...filteredTasks].sort((a, b) => getDaysUntilDue(a) - getDaysUntilDue(b));

  const overdueCount = tasks.filter(t => getDaysUntilDue(t) <= 0).length;
  const soonCount = tasks.filter(t => {
    const days = getDaysUntilDue(t);
    return days > 0 && days <= 3;
  }).length;

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">💧 Gear Maintenance</h1>
            <p className="text-gray-400">Keep your equipment in top condition</p>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-medium"
          >
            + Add Task
          </button>
        </div>

        {/* Status Summary */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-red-900/30 border border-red-800 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-red-400">{overdueCount}</p>
            <p className="text-sm text-gray-400">Overdue</p>
          </div>
          <div className="bg-yellow-900/30 border border-yellow-800 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-yellow-400">{soonCount}</p>
            <p className="text-sm text-gray-400">Due Soon</p>
          </div>
          <div className="bg-green-900/30 border border-green-800 rounded-lg p-4 text-center">
            <p className="text-3xl font-bold text-green-400">{tasks.length - overdueCount - soonCount}</p>
            <p className="text-sm text-gray-400">Up to Date</p>
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1 rounded-full text-sm ${
                selectedCategory === cat.id ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'
              }`}
            >
              {cat.emoji} {cat.label}
            </button>
          ))}
        </div>

        {/* Add Task Modal */}
        {showAddForm && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
            <div className="bg-gray-800 rounded-xl p-6 max-w-md w-full">
              <h2 className="text-xl font-semibold mb-4">Add Maintenance Task</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Task Name</label>
                  <input
                    type="text"
                    value={newTask.name}
                    onChange={(e) => setNewTask({...newTask, name: e.target.value})}
                    className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    placeholder="e.g., Clean UV filter"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Description</label>
                  <input
                    type="text"
                    value={newTask.description}
                    onChange={(e) => setNewTask({...newTask, description: e.target.value})}
                    className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    placeholder="How to do it"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Interval (days)</label>
                    <input
                      type="number"
                      value={newTask.interval}
                      onChange={(e) => setNewTask({...newTask, interval: parseInt(e.target.value)})}
                      className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Category</label>
                    <select
                      value={newTask.category}
                      onChange={(e) => setNewTask({...newTask, category: e.target.value as CategoryType})}
                      className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    >
                      <option value="lens">Lens</option>
                      <option value="sensor">Sensor</option>
                      <option value="body">Body</option>
                      <option value="accessories">Accessories</option>
                      <option value="storage">Storage</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={addTask} className="flex-1 bg-blue-600 hover:bg-blue-700 py-2 rounded-lg font-medium">
                  Add Task
                </button>
                <button onClick={() => setShowAddForm(false)} className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg">
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tasks List */}
        <div className="space-y-3">
          {sortedTasks.map(task => {
            const { status, color, bg } = getStatus(task);
            const daysUntil = getDaysUntilDue(task);
            return (
              <div key={task.id} className={`${bg} rounded-lg p-4`}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold">{task.name}</h3>
                      <span className="text-xs bg-gray-700 px-2 py-0.5 rounded">{task.category}</span>
                    </div>
                    <p className="text-sm text-gray-400">{task.description}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Every {task.interval} days • 
                      {task.lastDone ? ` Last done: ${task.lastDone}` : ' Never done'}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className={`font-bold ${color}`}>
                        {status === 'overdue' ? `${Math.abs(daysUntil)} days overdue` : 
                         status === 'soon' ? `Due in ${daysUntil} days` : 
                         `${daysUntil} days left`}
                      </p>
                    </div>
                    <button
                      onClick={() => markDone(task.id)}
                      className="bg-green-600 hover:bg-green-700 px-3 py-1 rounded text-sm"
                    >
                      ✓ Done
                    </button>
                    <button
                      onClick={() => deleteTask(task.id)}
                      className="text-gray-500 hover:text-red-400"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tips */}
        <div className="mt-8 bg-gray-800 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4">💡 Maintenance Tips</h2>
          <div className="grid gap-4 md:grid-cols-2 text-sm">
            <div>
              <h3 className="font-medium text-blue-400 mb-2">Sensor Cleaning</h3>
              <ul className="text-gray-400 space-y-1">
                <li>• Always use rocket blower first</li>
                <li>• Wet clean only if blower doesn&apos;t work</li>
                <li>• Use proper sensor swabs for APS-C</li>
                <li>• Work in a dust-free environment</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium text-green-400 mb-2">Lens Care</h3>
              <ul className="text-gray-400 space-y-1">
                <li>• Never touch glass with fingers</li>
                <li>• Use UV filter for protection</li>
                <li>• Store in dry place with silica gel</li>
                <li>• Clean from center outward</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
