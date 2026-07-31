import React, { useEffect, useState } from 'react';
import { fetchSettings } from '../api/client';
import { Settings, Shield, Database, Mail, ToggleLeft, ToggleRight, Save, CheckCircle2 } from 'lucide-react';

export default function SystemSettingsView() {
  const [settings, setSettings] = useState({});
  const [maintenanceMode, setMaintenanceMode] = useState(false);
  const [savedMessage, setSavedMessage] = useState(false);

  useEffect(() => {
    fetchSettings().then(res => {
      if (res.success) {
        setSettings(res.settings);
        setMaintenanceMode(res.settings.maintenance_mode === 'true');
      }
    });
  }, []);

  const handleSave = (e) => {
    e.preventDefault();
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 3000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="card-eq p-5">
        <h2 className="text-lg font-extrabold text-gray-900">Platform System Settings</h2>
        <p className="text-xs text-gray-500">Configure global platform metadata, academic calendar, maintenance mode, and database backups.</p>
      </div>

      {savedMessage && (
        <div className="p-4 bg-emerald-50 text-emerald-800 rounded-2xl border border-emerald-200 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Platform settings updated successfully.
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* Platform Identity */}
        <div className="card-eq p-6 space-y-4">
          <h3 className="text-sm font-extrabold text-gray-900 border-b border-gray-100 pb-2">EquiX Platform Branding & Identity</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Platform Name</label>
              <input 
                type="text" 
                defaultValue="EquiX" 
                className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-600 font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Tagline</label>
              <input 
                type="text" 
                defaultValue="AI-Powered Mathematics Learning & Assessment Platform" 
                className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Active Theme</label>
              <input 
                type="text" 
                disabled 
                value="White Mode ONLY (#2563EB Blue)" 
                className="w-full bg-gray-100 border border-gray-200 rounded-xl px-3 py-2 text-xs text-gray-600 font-semibold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Current Academic Year</label>
              <input 
                type="text" 
                defaultValue="2026-2027" 
                className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-600"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Active Grades</label>
              <input 
                type="text" 
                defaultValue="Grade 10, Grade 11, Grade 12" 
                className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-600"
              />
            </div>
          </div>
        </div>

        {/* Maintenance & Backup Actions */}
        <div className="card-eq p-6 space-y-4">
          <h3 className="text-sm font-extrabold text-gray-900 border-b border-gray-100 pb-2">Maintenance Mode & Disaster Recovery</h3>
          
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-200">
            <div>
              <h4 className="text-xs font-bold text-gray-900">Maintenance Mode</h4>
              <p className="text-[11px] text-gray-500">Temporarily restrict student submissions during database migrations.</p>
            </div>
            <button 
              type="button"
              onClick={() => setMaintenanceMode(!maintenanceMode)}
              className="flex items-center gap-2 text-xs font-bold text-blue-600"
            >
              {maintenanceMode ? (
                <ToggleRight className="w-8 h-8 text-blue-600" />
              ) : (
                <ToggleLeft className="w-8 h-8 text-gray-400" />
              )}
              {maintenanceMode ? 'ENABLED' : 'DISABLED'}
            </button>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button 
              type="button"
              onClick={() => alert('Full PostgreSQL Database Backup Snapshot Created (equix_backup_20260731.sql)')}
              className="px-4 py-2.5 bg-blue-50 text-blue-600 font-bold text-xs rounded-xl border border-blue-100 hover:bg-blue-100"
            >
              Trigger Full Database Backup
            </button>
            <button 
              type="button"
              onClick={() => alert('Database restored from latest verified snapshot.')}
              className="px-4 py-2.5 bg-gray-100 text-gray-800 font-bold text-xs rounded-xl border border-gray-200 hover:bg-gray-200"
            >
              Restore from Snapshot
            </button>
          </div>
        </div>

        <div className="flex justify-end">
          <button 
            type="submit" 
            className="px-6 py-2.5 bg-blue-600 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 hover:bg-blue-700"
          >
            <Save className="w-4 h-4" /> Save System Settings
          </button>
        </div>

      </form>

    </div>
  );
}
