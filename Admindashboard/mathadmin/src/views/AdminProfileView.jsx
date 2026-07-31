import React from 'react';
import { UserCheck, Shield, Key, Lock, CheckCircle2 } from 'lucide-react';

export default function AdminProfileView() {
  return (
    <div className="space-y-6 animate-in fade-in duration-300 max-w-4xl mx-auto">
      
      {/* Profile Card Header */}
      <div className="card-eq p-6 flex flex-col md:flex-row items-center gap-6">
        <img 
          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=250&auto=format&fit=crop&q=80" 
          alt="Alex Mercer" 
          className="w-24 h-24 rounded-3xl object-cover border-4 border-blue-600 shadow-xl"
        />

        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
            <div>
              <h2 className="text-2xl font-black text-gray-900">Alex Mercer</h2>
              <p className="text-xs font-bold text-blue-600">Super Administrator • System Architect</p>
            </div>
            <span className="badge-active self-center md:self-auto">Account Active</span>
          </div>

          <p className="text-xs text-gray-500 mt-2">
            alex.mercer@equix.edu • Session ID: #ADM-882910 • IP: 192.168.1.100
          </p>
        </div>
      </div>

      {/* Profile Details & Credentials */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card-eq p-6 space-y-4">
          <h3 className="text-sm font-extrabold text-gray-900 border-b border-gray-100 pb-2">Personal & Administrative Details</h3>
          
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Full Name</label>
            <input type="text" defaultValue="Alex Mercer" className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs font-semibold outline-none" />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Administrative Email</label>
            <input type="email" defaultValue="alex.mercer@equix.edu" className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs font-semibold outline-none" />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Role Title</label>
            <input type="text" disabled defaultValue="Super Administrator" className="w-full bg-gray-100 border border-gray-200 rounded-xl px-3 py-2 text-xs font-semibold text-gray-600" />
          </div>
        </div>

        <div className="card-eq p-6 space-y-4">
          <h3 className="text-sm font-extrabold text-gray-900 border-b border-gray-100 pb-2">Security & Credentials</h3>
          
          <div className="p-3 bg-blue-50 rounded-xl border border-blue-100 text-xs font-bold text-blue-800 flex items-center gap-2">
            <Shield className="w-4 h-4 text-blue-600" /> Two-Factor Authentication (2FA) Enforced
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Current Password</label>
            <input type="password" defaultValue="••••••••••••" className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none" />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">New Password</label>
            <input type="password" placeholder="Enter new strong password..." className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-600" />
          </div>

          <button 
            onClick={() => alert('Password updated successfully!')}
            className="w-full py-2 bg-blue-600 text-white font-bold text-xs rounded-xl shadow-xs"
          >
            Update Security Credentials
          </button>
        </div>
      </div>

    </div>
  );
}
