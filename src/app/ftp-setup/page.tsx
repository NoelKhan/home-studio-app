'use client';

import React from 'react';
import Navigation from '@/components/Navigation';

export default function FTPSetupPage() {
  const clients = [
    { client: 'FileZilla', platform: 'All', cost: 'Free' },
    { client: 'Cyberduck', platform: 'Mac/Win', cost: 'Free' },
    { client: 'Transmit', platform: 'Mac', cost: 'Paid' },
    { client: 'WinSCP', platform: 'Windows', cost: 'Free' }
  ];

  const protocols = [
    { protocol: 'FTP', security: 'None', use: 'Legacy only' },
    { protocol: 'FTPS', security: 'TLS/SSL', use: 'Better security' },
    { protocol: 'SFTP', security: 'SSH', use: 'Recommended' },
    { protocol: 'WebDAV', security: 'HTTPS', use: 'Web-based' }
  ];

  const tips = [
    'Always use SFTP when possible',
    'Use strong passwords',
    'Set up key-based authentication',
    'Limit user permissions',
    'Monitor access logs',
    'Use non-standard ports',
    'Consider managed file transfer services',
    'Test before client delivery'
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navigation />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-2">🌐 FTP Setup</h1>
        <p className="text-gray-400 mb-8">File transfer protocol configuration</p>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-blue-400">💻 FTP Clients</h2>
            {clients.map((c, i) => (
              <div key={i} className="mb-2">
                <span className="text-blue-400 font-semibold">{c.client}</span>
                <p className="text-xs text-gray-400">{c.platform} | {c.cost}</p>
              </div>
            ))}
          </div>
          <div className="bg-gray-800 rounded-xl p-4">
            <h2 className="text-xl font-bold mb-4 text-green-400">🔒 Protocols</h2>
            {protocols.map((p, i) => (
              <div key={i} className="mb-2">
                <span className="text-green-400 font-semibold">{p.protocol}</span>
                <p className="text-xs text-gray-400">Security: {p.security} | {p.use}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-900/50 to-teal-900/50 rounded-xl p-6">
          <h2 className="text-xl font-bold mb-4">💡 FTP Tips</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {tips.map((t, i) => <div key={i} className="flex gap-2 text-sm"><span className="text-green-400">•</span>{t}</div>)}
          </div>
        </div>
      </main>
    </div>
  );
}