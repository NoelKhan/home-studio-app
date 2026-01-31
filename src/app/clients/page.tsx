'use client';

import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';

interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: string;
  notes: string;
  shoots: ShootRecord[];
  createdAt: string;
}

interface ShootRecord {
  id: string;
  date: string;
  type: string;
  duration: number;
  rate: number;
  notes: string;
  status: 'pending' | 'completed' | 'paid';
}

const CLIENT_TYPES = ['Portrait', 'Product', 'Event', 'Headshot', 'Family', 'Other'];

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [showClientForm, setShowClientForm] = useState(false);
  const [showShootForm, setShowShootForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  
  const [clientForm, setClientForm] = useState({
    name: '',
    email: '',
    phone: '',
    type: 'Portrait',
    notes: ''
  });

  const [shootForm, setShootForm] = useState({
    date: new Date().toISOString().split('T')[0],
    type: 'Portrait',
    duration: 1,
    rate: 0,
    notes: '',
    status: 'pending' as const
  });

  useEffect(() => {
    const saved = localStorage.getItem('home-studio-clients');
    if (saved) setClients(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('home-studio-clients', JSON.stringify(clients));
  }, [clients]);

  const addClient = () => {
    if (!clientForm.name) return;
    const newClient: Client = {
      id: Date.now().toString(),
      ...clientForm,
      shoots: [],
      createdAt: new Date().toISOString().split('T')[0]
    };
    setClients([newClient, ...clients]);
    setClientForm({ name: '', email: '', phone: '', type: 'Portrait', notes: '' });
    setShowClientForm(false);
  };

  const deleteClient = (id: string) => {
    if (confirm('Delete this client and all their records?')) {
      setClients(clients.filter(c => c.id !== id));
      if (selectedClient?.id === id) setSelectedClient(null);
    }
  };

  const addShoot = () => {
    if (!selectedClient) return;
    const newShoot: ShootRecord = {
      id: Date.now().toString(),
      ...shootForm
    };
    const updated = clients.map(c => 
      c.id === selectedClient.id 
        ? { ...c, shoots: [newShoot, ...c.shoots] }
        : c
    );
    setClients(updated);
    setSelectedClient({ ...selectedClient, shoots: [newShoot, ...selectedClient.shoots] });
    setShootForm({ date: new Date().toISOString().split('T')[0], type: 'Portrait', duration: 1, rate: 0, notes: '', status: 'pending' });
    setShowShootForm(false);
  };

  const updateShootStatus = (shootId: string, status: ShootRecord['status']) => {
    if (!selectedClient) return;
    const updatedShoots = selectedClient.shoots.map(s => 
      s.id === shootId ? { ...s, status } : s
    );
    const updated = clients.map(c => 
      c.id === selectedClient.id ? { ...c, shoots: updatedShoots } : c
    );
    setClients(updated);
    setSelectedClient({ ...selectedClient, shoots: updatedShoots });
  };

  const filteredClients = clients.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalEarnings = clients.reduce((sum, c) => 
    sum + c.shoots.filter(s => s.status === 'paid').reduce((s, sh) => s + sh.rate * sh.duration, 0), 0
  );

  const pendingEarnings = clients.reduce((sum, c) => 
    sum + c.shoots.filter(s => s.status === 'completed').reduce((s, sh) => s + sh.rate * sh.duration, 0), 0
  );

  return (
    <main className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">👥 Client Manager</h1>
            <p className="text-gray-400">Track clients and their photo sessions</p>
          </div>
          <button
            onClick={() => setShowClientForm(true)}
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg font-medium"
          >
            + Add Client
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-gray-800 rounded-lg p-4 text-center">
            <p className="text-2xl font-bold">{clients.length}</p>
            <p className="text-sm text-gray-400">Clients</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 text-center">
            <p className="text-2xl font-bold">{clients.reduce((s, c) => s + c.shoots.length, 0)}</p>
            <p className="text-sm text-gray-400">Total Shoots</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-green-400">${totalEarnings}</p>
            <p className="text-sm text-gray-400">Earned</p>
          </div>
          <div className="bg-gray-800 rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-yellow-400">${pendingEarnings}</p>
            <p className="text-sm text-gray-400">Pending</p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Client List */}
          <div className="md:col-span-1">
            <div className="bg-gray-800 rounded-xl p-4">
              <input
                type="text"
                placeholder="Search clients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-700 rounded-lg px-4 py-2 mb-4"
              />
              
              <div className="space-y-2 max-h-[60vh] overflow-y-auto">
                {filteredClients.length > 0 ? filteredClients.map(client => (
                  <button
                    key={client.id}
                    onClick={() => setSelectedClient(client)}
                    className={`w-full text-left p-3 rounded-lg transition ${
                      selectedClient?.id === client.id ? 'bg-blue-900' : 'bg-gray-700 hover:bg-gray-600'
                    }`}
                  >
                    <p className="font-medium">{client.name}</p>
                    <p className="text-sm text-gray-400">{client.type} • {client.shoots.length} shoots</p>
                  </button>
                )) : (
                  <p className="text-gray-500 text-center py-4">No clients yet</p>
                )}
              </div>
            </div>
          </div>

          {/* Client Details */}
          <div className="md:col-span-2">
            {selectedClient ? (
              <div className="bg-gray-800 rounded-xl p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-2xl font-bold">{selectedClient.name}</h2>
                    <p className="text-gray-400">{selectedClient.type}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setShowShootForm(true)}
                      className="bg-green-600 hover:bg-green-700 px-3 py-1 rounded text-sm"
                    >
                      + Add Shoot
                    </button>
                    <button
                      onClick={() => deleteClient(selectedClient.id)}
                      className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  {selectedClient.email && (
                    <div>
                      <p className="text-sm text-gray-400">Email</p>
                      <p>{selectedClient.email}</p>
                    </div>
                  )}
                  {selectedClient.phone && (
                    <div>
                      <p className="text-sm text-gray-400">Phone</p>
                      <p>{selectedClient.phone}</p>
                    </div>
                  )}
                </div>

                {selectedClient.notes && (
                  <div className="mb-6">
                    <p className="text-sm text-gray-400">Notes</p>
                    <p className="text-gray-300">{selectedClient.notes}</p>
                  </div>
                )}

                <h3 className="font-semibold mb-3">Photo Sessions</h3>
                {selectedClient.shoots.length > 0 ? (
                  <div className="space-y-3">
                    {selectedClient.shoots.map(shoot => (
                      <div key={shoot.id} className="bg-gray-700 rounded-lg p-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="font-medium">{shoot.type} Session</p>
                            <p className="text-sm text-gray-400">{shoot.date} • {shoot.duration}hr</p>
                            {shoot.notes && <p className="text-sm text-gray-500 mt-1">{shoot.notes}</p>}
                          </div>
                          <div className="text-right">
                            <p className="font-bold">${shoot.rate * shoot.duration}</p>
                            <select
                              value={shoot.status}
                              onChange={(e) => updateShootStatus(shoot.id, e.target.value as ShootRecord['status'])}
                              className={`mt-1 text-xs px-2 py-1 rounded ${
                                shoot.status === 'paid' ? 'bg-green-600' :
                                shoot.status === 'completed' ? 'bg-yellow-600' : 'bg-gray-600'
                              }`}
                            >
                              <option value="pending">Pending</option>
                              <option value="completed">Completed</option>
                              <option value="paid">Paid</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500">No sessions recorded</p>
                )}
              </div>
            ) : (
              <div className="bg-gray-800 rounded-xl p-8 text-center">
                <p className="text-gray-400">Select a client to view details</p>
              </div>
            )}
          </div>
        </div>

        {/* Add Client Modal */}
        {showClientForm && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
            <div className="bg-gray-800 rounded-xl p-6 max-w-md w-full">
              <h2 className="text-xl font-semibold mb-4">Add Client</h2>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Name *"
                  value={clientForm.name}
                  onChange={(e) => setClientForm({...clientForm, name: e.target.value})}
                  className="w-full bg-gray-700 rounded-lg px-4 py-2"
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={clientForm.email}
                  onChange={(e) => setClientForm({...clientForm, email: e.target.value})}
                  className="w-full bg-gray-700 rounded-lg px-4 py-2"
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  value={clientForm.phone}
                  onChange={(e) => setClientForm({...clientForm, phone: e.target.value})}
                  className="w-full bg-gray-700 rounded-lg px-4 py-2"
                />
                <select
                  value={clientForm.type}
                  onChange={(e) => setClientForm({...clientForm, type: e.target.value})}
                  className="w-full bg-gray-700 rounded-lg px-4 py-2"
                >
                  {CLIENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
                <textarea
                  placeholder="Notes"
                  value={clientForm.notes}
                  onChange={(e) => setClientForm({...clientForm, notes: e.target.value})}
                  className="w-full bg-gray-700 rounded-lg px-4 py-2"
                  rows={2}
                />
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={addClient} className="flex-1 bg-blue-600 hover:bg-blue-700 py-2 rounded-lg">Add Client</button>
                <button onClick={() => setShowClientForm(false)} className="px-4 py-2 bg-gray-700 rounded-lg">Cancel</button>
              </div>
            </div>
          </div>
        )}

        {/* Add Shoot Modal */}
        {showShootForm && (
          <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
            <div className="bg-gray-800 rounded-xl p-6 max-w-md w-full">
              <h2 className="text-xl font-semibold mb-4">Add Session for {selectedClient?.name}</h2>
              <div className="space-y-4">
                <input
                  type="date"
                  value={shootForm.date}
                  onChange={(e) => setShootForm({...shootForm, date: e.target.value})}
                  className="w-full bg-gray-700 rounded-lg px-4 py-2"
                />
                <select
                  value={shootForm.type}
                  onChange={(e) => setShootForm({...shootForm, type: e.target.value})}
                  className="w-full bg-gray-700 rounded-lg px-4 py-2"
                >
                  {CLIENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-gray-400">Hours</label>
                    <input
                      type="number"
                      min="0.5"
                      step="0.5"
                      value={shootForm.duration}
                      onChange={(e) => setShootForm({...shootForm, duration: parseFloat(e.target.value)})}
                      className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-400">Rate/hr ($)</label>
                    <input
                      type="number"
                      min="0"
                      value={shootForm.rate}
                      onChange={(e) => setShootForm({...shootForm, rate: parseFloat(e.target.value)})}
                      className="w-full bg-gray-700 rounded-lg px-4 py-2"
                    />
                  </div>
                </div>
                <textarea
                  placeholder="Session notes"
                  value={shootForm.notes}
                  onChange={(e) => setShootForm({...shootForm, notes: e.target.value})}
                  className="w-full bg-gray-700 rounded-lg px-4 py-2"
                  rows={2}
                />
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={addShoot} className="flex-1 bg-green-600 hover:bg-green-700 py-2 rounded-lg">Add Session</button>
                <button onClick={() => setShowShootForm(false)} className="px-4 py-2 bg-gray-700 rounded-lg">Cancel</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
