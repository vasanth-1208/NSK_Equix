import React, { useEffect, useState } from 'react';
import { fetchUserManagement } from '../api/client';
import { ShieldCheck, Lock, Key, UserCheck, Shield, Check, X } from 'lucide-react';

export default function UserManagementView() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserManagement()
      .then(res => {
        if (res.success) setData(res);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Loading User Permissions Matrix...</div>;
  }

  const roles = data?.roles || [];
  const permissions = data?.permissions || [];

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="card-eq p-5">
        <h2 className="text-lg font-extrabold text-gray-900">User Access Control & Permissions Matrix</h2>
        <p className="text-xs text-gray-500">Manage fine-grained Create, Read, Update, Delete (CRUD) security permissions across Super Admin, Admin, Faculty, and Student roles.</p>
      </div>

      {/* Roles Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {roles.map((r) => (
          <div key={r.id} className="card-eq p-5 relative">
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3 border border-blue-100">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="text-base font-extrabold text-gray-900">{r.role_name}</h3>
            <p className="text-xs text-gray-500 mt-1 line-clamp-2">{r.description}</p>
            <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
              <span className="font-bold text-blue-600">{r.user_count} Users</span>
              <button 
                onClick={() => alert(`Editing role permissions for ${r.role_name}`)}
                className="text-xs font-semibold text-blue-600 hover:underline"
              >
                Configure
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Permissions Matrix Table */}
      <div className="card-eq overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Role Access Control Matrix</h4>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-200 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                <th className="py-3.5 px-4">Role</th>
                <th className="py-3.5 px-4">Module / Entity</th>
                <th className="py-3.5 px-4 text-center">Create</th>
                <th className="py-3.5 px-4 text-center">Read</th>
                <th className="py-3.5 px-4 text-center">Update</th>
                <th className="py-3.5 px-4 text-center">Delete</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs">
              {permissions.map((p) => (
                <tr key={p.id} className="hover:bg-blue-50/40">
                  <td className="py-3 px-4 font-bold text-gray-900">{p.role_name}</td>
                  <td className="py-3 px-4 text-blue-600 font-semibold">{p.module_name}</td>
                  <td className="py-3 px-4 text-center">
                    {p.can_create ? <Check className="w-4 h-4 text-emerald-600 mx-auto" /> : <X className="w-4 h-4 text-gray-300 mx-auto" />}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {p.can_read ? <Check className="w-4 h-4 text-emerald-600 mx-auto" /> : <X className="w-4 h-4 text-gray-300 mx-auto" />}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {p.can_update ? <Check className="w-4 h-4 text-emerald-600 mx-auto" /> : <X className="w-4 h-4 text-gray-300 mx-auto" />}
                  </td>
                  <td className="py-3 px-4 text-center">
                    {p.can_delete ? <Check className="w-4 h-4 text-emerald-600 mx-auto" /> : <X className="w-4 h-4 text-gray-300 mx-auto" />}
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
