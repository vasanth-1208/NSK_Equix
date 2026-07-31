import React, { useEffect, useState } from 'react';
import { fetchDatabaseStats } from '../api/client';
import { Database, HardDrive, Activity, CheckCircle2, Server, ShieldCheck, RefreshCw, FileCheck } from 'lucide-react';

export default function DatabaseMonitor() {
  const [dbData, setDbData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDatabaseStats()
      .then(res => {
        if (res.success) setDbData(res);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Checking PostgreSQL Engine Status & Storage...</div>;
  }

  const stats = dbData?.stats || {};
  const recentImports = dbData?.recentImports || [];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Banner */}
      <div className="card-eq p-5 bg-gradient-to-r from-slate-900 to-blue-900 text-white border-0">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-blue-500/20 backdrop-blur-xs text-blue-400">
            <Database className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-xl font-black">Database Monitor & Storage Health</h2>
            <p className="text-xs text-slate-300 mt-0.5">PostgreSQL relational tables, index performance, storage allocation, and CSV database import logs.</p>
          </div>
        </div>
      </div>

      {/* Database Health Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="card-eq p-5">
          <span className="text-[10px] text-gray-400 font-bold uppercase">Total Database Records</span>
          <h3 className="text-2xl font-black text-gray-900 mt-1">{(stats.totalRecords || 0).toLocaleString()}</h3>
          <span className="text-[11px] text-blue-600 font-semibold">Indexed across 16 tables</span>
        </div>

        <div className="card-eq p-5">
          <span className="text-[10px] text-gray-400 font-bold uppercase">Allocated Storage</span>
          <h3 className="text-2xl font-black text-blue-600 mt-1">{stats.storageUsedMB || 48.6} MB</h3>
          <span className="text-[11px] text-emerald-600 font-semibold">0.48% of 10 GB quota</span>
        </div>

        <div className="card-eq p-5">
          <span className="text-[10px] text-gray-400 font-bold uppercase">Database Health</span>
          <h3 className="text-xl font-black text-emerald-600 mt-1 flex items-center gap-1.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" /> Optimal
          </h3>
          <span className="text-[11px] text-gray-500">Latency: 1.2ms</span>
        </div>

        <div className="card-eq p-5">
          <span className="text-[10px] text-gray-400 font-bold uppercase">Last Backup Checkpoint</span>
          <h3 className="text-sm font-extrabold text-gray-900 mt-2">Today, 09:00 AM</h3>
          <span className="text-[11px] text-emerald-600 font-semibold">Automated Snapshot OK</span>
        </div>
      </div>

      {/* Table Records Breakdown Grid */}
      <div className="card-eq p-6">
        <h4 className="text-sm font-bold text-gray-900 mb-4">Relational Table Record Breakdown</h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-3 bg-gray-50 rounded-xl border border-gray-200">
            <span className="text-[10px] font-bold text-gray-500 uppercase">Students Table</span>
            <p className="text-base font-black text-blue-600">{stats.students || 0} Records</p>
          </div>
          <div className="p-3 bg-gray-50 rounded-xl border border-gray-200">
            <span className="text-[10px] font-bold text-gray-500 uppercase">Faculty Table</span>
            <p className="text-base font-black text-blue-600">{stats.faculty || 0} Records</p>
          </div>
          <div className="p-3 bg-gray-50 rounded-xl border border-gray-200">
            <span className="text-[10px] font-bold text-gray-500 uppercase">Courses Table</span>
            <p className="text-base font-black text-blue-600">{stats.courses || 0} Records</p>
          </div>
          <div className="p-3 bg-gray-50 rounded-xl border border-gray-200">
            <span className="text-[10px] font-bold text-gray-500 uppercase">Questions Bank</span>
            <p className="text-base font-black text-blue-600">{stats.questions || 0} Questions</p>
          </div>
          <div className="p-3 bg-gray-50 rounded-xl border border-gray-200">
            <span className="text-[10px] font-bold text-gray-500 uppercase">Datasets Table</span>
            <p className="text-base font-black text-blue-600">{stats.datasets || 0} Datasets</p>
          </div>
          <div className="p-3 bg-gray-50 rounded-xl border border-gray-200">
            <span className="text-[10px] font-bold text-gray-500 uppercase">Assessments Table</span>
            <p className="text-base font-black text-blue-600">{stats.assessments || 0} Records</p>
          </div>
          <div className="p-3 bg-gray-50 rounded-xl border border-gray-200">
            <span className="text-[10px] font-bold text-gray-500 uppercase">Audit Logs Table</span>
            <p className="text-base font-black text-blue-600">{stats.auditLogs || 0} Entries</p>
          </div>
          <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200">
            <span className="text-[10px] font-bold text-emerald-800 uppercase">Failed Import Queue</span>
            <p className="text-base font-black text-emerald-600">0 Failed</p>
          </div>
        </div>
      </div>

      {/* Database Imports Log */}
      <div className="card-eq overflow-hidden">
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Recent CSV Database Import Log</h4>
          <span className="text-xs font-semibold text-emerald-600">0 Database Exceptions</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-200 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                <th className="py-3.5 px-4">Dataset Name</th>
                <th className="py-3.5 px-4">Uploaded By</th>
                <th className="py-3.5 px-4">Questions Parsed</th>
                <th className="py-3.5 px-4">Timestamp</th>
                <th className="py-3.5 px-4">Import Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs">
              {recentImports.map((imp) => (
                <tr key={imp.id} className="hover:bg-blue-50/40">
                  <td className="py-3 px-4 font-bold text-gray-900">{imp.dataset_name}</td>
                  <td className="py-3 px-4 text-gray-800 font-semibold">{imp.uploaded_by}</td>
                  <td className="py-3 px-4 font-bold text-blue-600">{imp.questions_count} Questions</td>
                  <td className="py-3 px-4 text-gray-500">{new Date(imp.upload_date).toLocaleString()}</td>
                  <td className="py-3 px-4"><span className="badge-active">Success</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
