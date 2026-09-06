'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Users, Settings, ShieldAlert, Globe, Activity, Search } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-zyreon-black text-white p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <div className="flex items-center gap-3 text-zyreon-accent mb-4">
              <ShieldAlert size={20} />
              <span className="text-xs font-bold uppercase tracking-widest">System Administration</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter">Global <span className="text-zyreon-accent">Control</span></h1>
          </div>
          <div className="flex gap-4">
            <button className="px-6 py-3 glass rounded-full font-bold hover:bg-white/10 transition-all flex items-center gap-2">
              <Settings size={18} />
              System Config
            </button>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="glass p-8 rounded-3xl border border-white/10 relative overflow-hidden">
            <div className="relative z-10">
              <div className="text-white/40 text-sm font-medium mb-2">Active Users (Live)</div>
              <div className="text-4xl font-black">1,402</div>
              <div className="text-green-400 text-xs mt-2 font-bold">Stable load</div>
            </div>
            <div className="absolute -bottom-4 -right-4 text-white/5">
              <Users size={120} />
            </div>
          </div>
          <div className="glass p-8 rounded-3xl border border-white/10 relative overflow-hidden">
            <div className="relative z-10">
              <div className="text-white/40 text-sm font-medium mb-2">Infrastructure Health</div>
              <div className="text-4xl font-black">99.9%</div>
              <div className="text-zyreon-accent text-xs mt-2 font-bold">All systems operational</div>
            </div>
            <div className="absolute -bottom-4 -right-4 text-white/5">
              <Activity size={120} />
            </div>
          </div>
          <div className="glass p-8 rounded-3xl border border-white/10 relative overflow-hidden">
            <div className="relative z-10">
              <div className="text-white/40 text-sm font-medium mb-2">Global Reach</div>
              <div className="text-4xl font-black">42 Countries</div>
              <div className="text-white/40 text-xs mt-2 font-bold">Expanding to APAC</div>
            </div>
            <div className="absolute -bottom-4 -right-4 text-white/5">
              <Globe size={120} />
            </div>
          </div>
        </div>

        <div className="glass rounded-[3rem] border border-white/10 overflow-hidden">
          <div className="p-8 border-b border-white/10 flex items-center justify-between">
            <h3 className="text-2xl font-bold">User Management</h3>
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" size={18} />
              <input
                type="text"
                placeholder="Search users..."
                className="pl-12 pr-4 py-2 glass rounded-full border border-white/10 outline-none focus:border-zyreon-accent/50 text-sm w-64"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-white/5">
                <tr className="text-white/40 text-xs uppercase tracking-widest">
                  <th className="px-8 py-6">User</th>
                  <th className="px-8 py-6">Role</th>
                  <th className="px-8 py-6">Level</th>
                  <th className="px-8 py-6">Status</th>
                  <th className="px-8 py-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[1, 2, 3, 4, 5].map(i => (
                  <tr key={i} className="hover:bg-white/5 transition-colors">
                    <td className="px-8 py-6 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-white/10" />
                      <span className="font-medium">User {i}</span>
                    </td>
                    <td className="px-8 py-6">
                      <span className="px-2 py-1 rounded-md bg-white/5 text-[10px] font-bold text-white/60 uppercase">
                        {i === 1 ? 'Admin' : 'Student'}
                      </span>
                    </td>
                    <td className="px-8 py-6 font-mono text-white/60">LVL {Math.floor(Math.random() * 50)}</td>
                    <td className="px-8 py-6">
                      <span className="flex items-center gap-2 text-xs text-green-400">
                        <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                        Active
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <button className="p-2 text-white/40 hover:text-white transition-colors">
                        <Settings size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
