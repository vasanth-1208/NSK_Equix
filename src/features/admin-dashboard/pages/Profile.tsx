import React, { useState } from 'react';
import { User, Check } from 'lucide-react';
import { adminBrand } from '../constants';

export const Profile: React.FC = () => {
  const [name, setName] = useState(adminBrand.adminName);
  const [email, setEmail] = useState('aris.thorne@equix.edu');
  const [saved, setSaved] = useState(false);

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 pb-12 max-w-3xl">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
          <User className="w-6 h-6 text-[#2563EB]" /> EquiX Profile & Credentials
        </h1>
        <p className="text-[#374151] text-xs sm:text-sm mt-0.5">
          Manage your Administrator credentials and personal details.
        </p>
      </div>

      {saved && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs rounded-[12.5px] flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-600" /> Profile updated successfully!
        </div>
      )}

      <div className="p-6 rounded-[12.5px] white-card space-y-6 bg-white border border-slate-200">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full flex items-center justify-center bg-gradient-to-br from-blue-600 to-sky-400 text-white font-black text-3xl shadow-lg border-4 border-blue-500">
            {adminBrand.avatarInitial}
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">{name}</h2>
            <p className="text-xs text-[#2563EB] font-semibold">{adminBrand.memberRole}</p>
            <p className="text-[11px] text-slate-400 mt-0.5 font-mono">Member ID: EQX-ADM-8890</p>
          </div>
        </div>

        <form onSubmit={handleUpdate} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[#374151] font-semibold mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-[12.5px] p-2.5 text-slate-900 focus:outline-none focus:border-[#2563EB]"
              />
            </div>
            <div>
              <label className="block text-[#374151] font-semibold mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-[12.5px] p-2.5 text-slate-900 focus:outline-none focus:border-[#2563EB]"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-[12.5px] bg-[#2563EB] text-white font-bold text-xs shadow-sm hover:bg-blue-700 transition-colors"
            >
              Update Profile Details
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};



