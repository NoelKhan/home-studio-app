'use client';

import React, { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';

interface Project {
  id: string;
  name: string;
  client: string;
  type: string;
  status: 'planning' | 'scheduled' | 'shooting' | 'editing' | 'review' | 'delivered' | 'archived';
  shootDate?: string;
  dueDate?: string;
  images: { total: number; culled: number; edited: number; delivered: number };
  notes: string;
  tasks: { id: string; text: string; done: boolean }[];
  createdAt: string;
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [filter, setFilter] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('home-studio-projects');
    if (saved) setProjects(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('home-studio-projects', JSON.stringify(projects));
  }, [projects]);

  const statuses = [
    { id: 'planning', label: 'Planning', color: 'bg-gray-600', icon: '📝' },
    { id: 'scheduled', label: 'Scheduled', color: 'bg-blue-600', icon: '📅' },
    { id: 'shooting', label: 'Shooting', color: 'bg-purple-600', icon: '📷' },
    { id: 'editing', label: 'Editing', color: 'bg-yellow-600', icon: '🖼️' },
    { id: 'review', label: 'Review', color: 'bg-orange-600', icon: '👁️' },
    { id: 'delivered', label: 'Delivered', color: 'bg-green-600', icon: '✅' },
    { id: 'archived', label: 'Archived', color: 'bg-gray-800', icon: '📦' },
  ];

  const projectTypes = ['Portrait', 'Event', 'Product', 'Headshot', 'Wedding', 'Commercial', 'Personal', 'Other'];

  const createProject = () => {
    const newProject: Project = {
      id: Date.now().toString(),
      name: 'New Project',
      client: '',
      type: 'Portrait',
      status: 'planning',
      images: { total: 0, culled: 0, edited: 0, delivered: 0 },
      notes: '',
      tasks: [],
      createdAt: new Date().toISOString()
    };
    setProjects([newProject, ...projects]);
    setSelectedProject(newProject.id);
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    setProjects(projects.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const deleteProject = (id: string) => {
    if (confirm('Delete this project?')) {
      setProjects(projects.filter(p => p.id !== id));
      if (selectedProject === id) setSelectedProject(null);
    }
  };

  const addTask = (projectId: string, text: string) => {
    const project = projects.find(p => p.id === projectId);
    if (project && text) {
      updateProject(projectId, {
        tasks: [...project.tasks, { id: Date.now().toString(), text, done: false }]
      });
    }
  };

  const toggleTask = (projectId: string, taskId: string) => {
    const project = projects.find(p => p.id === projectId);
    if (project) {
      updateProject(projectId, {
        tasks: project.tasks.map(t => t.id === taskId ? { ...t, done: !t.done } : t)
      });
    }
  };

  const currentProject = projects.find(p => p.id === selectedProject);

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.status === filter);

  const getStatusCounts = () => {
    return statuses.map(s => ({
      ...s,
      count: projects.filter(p => p.status === s.id).length
    }));
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-4xl font-bold">Project Manager</h1>
            <p className="text-gray-400">Track your photography projects from start to finish</p>
          </div>
          <button
            onClick={createProject}
            className="bg-yellow-600 hover:bg-yellow-500 px-4 py-2 rounded-lg"
          >
            + New Project
          </button>
        </div>

        {/* Status Overview */}
        <div className="grid grid-cols-4 md:grid-cols-7 gap-2 mb-6">
          {getStatusCounts().map(status => (
            <button
              key={status.id}
              onClick={() => setFilter(filter === status.id ? 'all' : status.id)}
              className={`p-3 rounded-lg text-center transition-all ${
                filter === status.id ? 'ring-2 ring-yellow-400' : ''
              } ${status.color}`}
            >
              <div className="text-xl">{status.icon}</div>
              <div className="text-lg font-bold">{status.count}</div>
              <div className="text-xs">{status.label}</div>
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Project List */}
          <div className="md:col-span-1 space-y-3">
            {filteredProjects.length === 0 ? (
              <div className="bg-gray-800 rounded-lg p-8 text-center">
                <div className="text-4xl mb-2">📷</div>
                <p className="text-gray-400">No projects yet</p>
                <button
                  onClick={createProject}
                  className="mt-4 bg-yellow-600 hover:bg-yellow-500 px-4 py-2 rounded"
                >
                  Create First Project
                </button>
              </div>
            ) : (
              filteredProjects.map(project => {
                const status = statuses.find(s => s.id === project.status);
                return (
                  <div
                    key={project.id}
                    onClick={() => setSelectedProject(project.id)}
                    className={`bg-gray-800 rounded-lg p-4 cursor-pointer transition-all ${
                      selectedProject === project.id ? 'ring-2 ring-yellow-400' : 'hover:bg-gray-750'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold">{project.name}</h3>
                      <span className={`px-2 py-1 rounded text-xs ${status?.color}`}>
                        {status?.icon} {status?.label}
                      </span>
                    </div>
                    <div className="text-sm text-gray-400">
                      {project.client || 'No client'}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {project.type} • {project.shootDate ? new Date(project.shootDate).toLocaleDateString() : 'No date'}
                    </div>
                    {/* Progress bar */}
                    {project.images.total > 0 && (
                      <div className="mt-3">
                        <div className="flex justify-between text-xs text-gray-500 mb-1">
                          <span>Progress</span>
                          <span>{project.images.delivered}/{project.images.total}</span>
                        </div>
                        <div className="h-1 bg-gray-700 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-green-500"
                            style={{ width: `${(project.images.delivered / project.images.total) * 100}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Project Detail */}
          <div className="md:col-span-2">
            {currentProject ? (
              <div className="bg-gray-800 rounded-lg p-6 space-y-6">
                {/* Header */}
                <div className="flex justify-between items-start">
                  <input
                    type="text"
                    value={currentProject.name}
                    onChange={(e) => updateProject(currentProject.id, { name: e.target.value })}
                    className="text-2xl font-bold bg-transparent border-b border-gray-600 w-full max-w-md"
                  />
                  <button
                    onClick={() => deleteProject(currentProject.id)}
                    className="text-red-400 hover:text-red-300 p-2"
                  >
                    🗑️
                  </button>
                </div>

                {/* Details Grid */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Client</label>
                    <input
                      type="text"
                      value={currentProject.client}
                      onChange={(e) => updateProject(currentProject.id, { client: e.target.value })}
                      placeholder="Client name"
                      className="w-full bg-gray-700 rounded p-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Type</label>
                    <select
                      value={currentProject.type}
                      onChange={(e) => updateProject(currentProject.id, { type: e.target.value })}
                      className="w-full bg-gray-700 rounded p-2"
                    >
                      {projectTypes.map(t => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Shoot Date</label>
                    <input
                      type="date"
                      value={currentProject.shootDate || ''}
                      onChange={(e) => updateProject(currentProject.id, { shootDate: e.target.value })}
                      className="w-full bg-gray-700 rounded p-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Due Date</label>
                    <input
                      type="date"
                      value={currentProject.dueDate || ''}
                      onChange={(e) => updateProject(currentProject.id, { dueDate: e.target.value })}
                      className="w-full bg-gray-700 rounded p-2"
                    />
                  </div>
                </div>

                {/* Status */}
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Status</label>
                  <div className="flex flex-wrap gap-2">
                    {statuses.filter(s => s.id !== 'archived').map(status => (
                      <button
                        key={status.id}
                        onClick={() => updateProject(currentProject.id, { status: status.id as Project['status'] })}
                        className={`px-3 py-2 rounded flex items-center gap-1 ${
                          currentProject.status === status.id
                            ? status.color + ' ring-2 ring-white'
                            : 'bg-gray-700 hover:bg-gray-600'
                        }`}
                      >
                        {status.icon} {status.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Image Counts */}
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Image Progress</label>
                  <div className="grid grid-cols-4 gap-3">
                    <div className="bg-gray-700 rounded p-3 text-center">
                      <input
                        type="number"
                        value={currentProject.images.total}
                        onChange={(e) => updateProject(currentProject.id, { 
                          images: { ...currentProject.images, total: Number(e.target.value) }
                        })}
                        className="w-full bg-transparent text-center text-xl font-bold"
                      />
                      <div className="text-xs text-gray-400">Total</div>
                    </div>
                    <div className="bg-gray-700 rounded p-3 text-center">
                      <input
                        type="number"
                        value={currentProject.images.culled}
                        onChange={(e) => updateProject(currentProject.id, { 
                          images: { ...currentProject.images, culled: Number(e.target.value) }
                        })}
                        className="w-full bg-transparent text-center text-xl font-bold text-blue-400"
                      />
                      <div className="text-xs text-gray-400">Culled</div>
                    </div>
                    <div className="bg-gray-700 rounded p-3 text-center">
                      <input
                        type="number"
                        value={currentProject.images.edited}
                        onChange={(e) => updateProject(currentProject.id, { 
                          images: { ...currentProject.images, edited: Number(e.target.value) }
                        })}
                        className="w-full bg-transparent text-center text-xl font-bold text-yellow-400"
                      />
                      <div className="text-xs text-gray-400">Edited</div>
                    </div>
                    <div className="bg-gray-700 rounded p-3 text-center">
                      <input
                        type="number"
                        value={currentProject.images.delivered}
                        onChange={(e) => updateProject(currentProject.id, { 
                          images: { ...currentProject.images, delivered: Number(e.target.value) }
                        })}
                        className="w-full bg-transparent text-center text-xl font-bold text-green-400"
                      />
                      <div className="text-xs text-gray-400">Delivered</div>
                    </div>
                  </div>
                </div>

                {/* Tasks */}
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Tasks</label>
                  <div className="space-y-2 mb-3">
                    {currentProject.tasks.map(task => (
                      <div 
                        key={task.id}
                        className={`flex items-center gap-3 p-2 rounded ${
                          task.done ? 'bg-green-900/30' : 'bg-gray-700'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={task.done}
                          onChange={() => toggleTask(currentProject.id, task.id)}
                          className="w-5 h-5"
                        />
                        <span className={task.done ? 'line-through text-gray-500' : ''}>
                          {task.text}
                        </span>
                      </div>
                    ))}
                  </div>
                  <input
                    type="text"
                    placeholder="Add task and press Enter..."
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && e.currentTarget.value) {
                        addTask(currentProject.id, e.currentTarget.value);
                        e.currentTarget.value = '';
                      }
                    }}
                    className="w-full bg-gray-700 rounded p-2"
                  />
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Notes</label>
                  <textarea
                    value={currentProject.notes}
                    onChange={(e) => updateProject(currentProject.id, { notes: e.target.value })}
                    placeholder="Project notes..."
                    className="w-full bg-gray-700 rounded p-3 min-h-[100px]"
                  />
                </div>
              </div>
            ) : (
              <div className="bg-gray-800 rounded-lg p-12 text-center">
                <div className="text-6xl mb-4">📋</div>
                <h2 className="text-xl font-bold mb-2">Select a Project</h2>
                <p className="text-gray-400">Choose a project from the list or create a new one</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
