import React, { useState } from 'react';
import { Settings as SettingsIcon, Globe, User, Check } from 'lucide-react';

export const Settings: React.FC = () => {
  const [department, setDepartment] = useState('Advanced Mathematics & Vector Spaces');
  const [language, setLanguage] = useState('English (US)');
  const [savedMsg, setSavedMsg] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 3000);
  };

  return (
    <div className="space-y-6 pb-12 max-w-3xl">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
          <SettingsIcon className="w-6 h-6 text-blue-600" /> EquiX Workspace Settings
        </h1>
        <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
          Manage platform defaults, academic department information, and localization preferences.
        </p>
      </div>

      {savedMsg && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs rounded-[12.5px] flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-600" /> Settings updated successfully!
        </div>
      )}

      <form onSubmit={handleSave} className="p-6 rounded-[12.5px] white-card space-y-6">
        <div className="space-y-3">
          <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <User className="w-4 h-4 text-blue-600" /> Academic Department
          </h2>
          <div>
            <label className="block text-xs text-slate-600 mb-1">Department Title</label>
            <input
              type="text"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-[12.5px] p-2.5 text-xs text-slate-900 focus:outline-none focus:border-blue-600"
            />
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <Globe className="w-4 h-4 text-blue-600" /> Localization & Language
          </h2>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-[12.5px] p-2.5 text-xs text-slate-900 focus:outline-none"
          >
            <option value="English (US)">English (US)</option>
            <option value="Spanish">Spanish (Español)</option>
            <option value="French">French (Français)</option>
            <option value="German">German (Deutsch)</option>
          </select>
        </div>

        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <button
            type="submit"
            className="px-6 py-2.5 rounded-[12.5px] bg-blue-600 text-white font-bold text-xs shadow-sm hover:bg-blue-700"
          >
            Save Preference Settings
          </button>
        </div>
      </form>
    </div>
  );
};



