import React, { useEffect, useState } from 'react';
import { fetchAuditLogs } from '../api/client';
import { FileSpreadsheet, Search, ShieldAlert, Filter, Calendar } from 'lucide-react';

export default function AuditLogsView() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  useEffect(() => {
    fetchAuditLogs()
      .then(res => {
        if (res.success) setLogs(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filteredLogs = logs.filter(l => {
    const matchesSearch = l.user_name.toLowerCase().includes(search.toLowerCase()) || 
                          l.action.toLowerCase().includes(search.toLowerCase()) ||
                          l.details.toLowerCase().includes(search.toLowerCase());
    const matchesCat = categoryFilter === 'All' || l.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="card-eq p-5">
        <h2 className="text-lg font-extrabold text-gray-900">System Security Audit Logs</h2>
        <p className="text-xs text-gray-500">Immutable activity audit trail capturing every system event, CSV upload, course change, and admin operation.</p>
      </div>

      {/* Filter Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="sm:col-span-2 relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input 
            type="text"
            placeholder="Search User, Action, or Details..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white border border-gray-200 rounded-xl pl-9 pr-4 py-2 text-xs font-medium outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <select 
          value={categoryFilter} 
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-medium text-gray-700 outline-none"
        >
          <option value="All">All Categories</option>
          <option value="System">System</option>
          <option value="Datasets">Datasets</option>
          <option value="User Management">User Management</option>
          <option value="Assessment">Assessment</option>
          <option value="Database">Database</option>
          <option value="Courses">Courses</option>
          <option value="Reports">Reports</option>
        </select>
      </div>

      {/* Audit Trail Table */}
      <div className="card-eq overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-200 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                <th className="py-3.5 px-4">Date & Time</th>
                <th className="py-3.5 px-4">User & Role</th>
                <th className="py-3.5 px-4">Action</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">IP Address</th>
                <th className="py-3.5 px-4">Event Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs">
              {loading ? (
                <tr><td colSpan="6" className="p-8 text-center text-gray-500">Loading audit logs...</td></tr>
              ) : filteredLogs.map((log) => (
                <tr key={log.id} className="hover:bg-blue-50/40 transition-colors">
                  <td className="py-3 px-4 text-gray-500 font-medium whitespace-nowrap">
                    {new Date(log.timestamp).toLocaleString()}
                  </td>
                  <td className="py-3 px-4">
                    <p className="font-bold text-gray-900">{log.user_name}</p>
                    <span className="text-[10px] text-gray-500">{log.user_role}</span>
                  </td>
                  <td className="py-3 px-4 font-extrabold text-blue-600">{log.action}</td>
                  <td className="py-3 px-4">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-100">
                      {log.category}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-600 font-mono text-[11px]">{log.ip_address}</td>
                  <td className="py-3 px-4 text-gray-700 font-medium">{log.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
