import React from 'react';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  // Mock data for pending approvals
  const pendingRequests = [
    { id: 1, name: "Starlight Cinemas", location: "Mumbai", status: "Pending" },
    { id: 2, name: "Galaxy Screen", location: "Delhi", status: "Pending" },
  ];

  return (
    <div className="max-w-7xl mx-auto p-6 text-white">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-purple-400">System Administrator</h1>
          <p className="text-slate-400 text-sm mt-1">Platform overview and management</p>
        </div>
        <div className="flex gap-4">
          <button className="bg-slate-800 hover:bg-slate-700 transition-colors text-white font-bold py-2.5 px-6 rounded-lg border border-slate-700">
            Manage Users
          </button>
          <button className="bg-slate-800 hover:bg-slate-700 transition-colors text-white font-bold py-2.5 px-6 rounded-lg border border-slate-700">
            Manage Theatres
          </button>
        </div>
      </div>

      {/* Admin Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-md">
          <p className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Total Users</p>
          <p className="text-3xl font-black text-white">14,502</p>
        </div>
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-md">
          <p className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Active Theatres</p>
          <p className="text-3xl font-black text-white">128</p>
        </div>
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-md">
          <p className="text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Total Revenue</p>
          <p className="text-3xl font-black text-green-400">₹12.4M</p>
        </div>
        <div className="bg-slate-800 p-6 rounded-xl border border-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.15)] relative overflow-hidden">
          <p className="text-purple-300 text-sm font-bold uppercase tracking-wider mb-2">System Health</p>
          <p className="text-3xl font-black text-white">99.9%</p>
          <div className="absolute top-0 right-0 w-16 h-16 bg-purple-500/20 rounded-bl-full"></div>
        </div>
      </div>

      {/* Pending Approvals Table */}
      <h2 className="text-xl font-bold mb-4">Pending Theatre Approvals</h2>
      <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900/50 border-b border-slate-700 text-slate-400 text-xs uppercase tracking-wider">
                <th className="p-4 font-semibold">Theatre Name</th>
                <th className="p-4 font-semibold">Location</th>
                <th className="p-4 font-semibold">Status</th>
                <th className="p-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {pendingRequests.map((req) => (
                <tr key={req.id} className="hover:bg-slate-700/20 transition-colors">
                  <td className="p-4 font-bold text-white">{req.name}</td>
                  <td className="p-4 text-slate-300 text-sm">{req.location}</td>
                  <td className="p-4">
                    <span className="bg-yellow-500/10 text-yellow-500 px-2.5 py-1 rounded-md text-xs font-bold border border-yellow-500/20">
                      {req.status}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <button className="text-green-400 hover:text-green-300 text-sm font-bold mr-4 transition-colors">Approve</button>
                    <button className="text-red-400 hover:text-red-300 text-sm font-bold transition-colors">Reject</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}