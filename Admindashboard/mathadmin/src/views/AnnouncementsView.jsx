import React, { useEffect, useState } from 'react';
import { fetchAnnouncements } from '../api/client';
import { Megaphone, Plus, Bell, Sparkles } from 'lucide-react';
import Modal from '../components/Modal';

export default function AnnouncementsView() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    fetchAnnouncements()
      .then(res => {
        if (res.success) setAnnouncements(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 card-eq p-5">
        <div>
          <h2 className="text-lg font-extrabold text-gray-900">Platform Announcements & Broadcasts</h2>
          <p className="text-xs text-gray-500">Broadcast platform-wide updates to students, faculty, or system administrators.</p>
        </div>

        <button 
          onClick={() => setModalOpen(true)}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          Create Broadcast Message
        </button>
      </div>

      {/* Announcements Stream */}
      <div className="space-y-4">
        {loading ? (
          <div className="p-8 text-center text-gray-500">Loading announcements...</div>
        ) : announcements.map((a) => (
          <div key={a.id} className="card-eq p-5 space-y-2 border-l-4 border-l-blue-600">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-700 uppercase">{a.priority} Priority</span>
                <span className="text-[10px] font-semibold text-gray-500">Target: {a.target_audience}</span>
              </div>
              <span className="text-xs text-gray-400 font-medium">{new Date(a.created_at).toLocaleString()}</span>
            </div>

            <h3 className="text-base font-extrabold text-gray-900">{a.title}</h3>
            <p className="text-xs text-gray-600 leading-relaxed">{a.message}</p>

            <div className="pt-2 flex items-center justify-between text-[11px] text-gray-400">
              <span>Broadcast by {a.created_by}</span>
              <span className="badge-active">{a.status}</span>
            </div>
          </div>
        ))}
      </div>

      {/* CREATE ANNOUNCEMENT MODAL */}
      {modalOpen && (
        <Modal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title="Create New Platform Broadcast"
        >
          <form onSubmit={(e) => { e.preventDefault(); alert('Announcement broadcasted successfully!'); setModalOpen(false); }} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Broadcast Title</label>
              <input type="text" required placeholder="e.g. EquiX v4.2 Mathematics Engine Live!" className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-600" />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Target Audience</label>
              <select className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none">
                <option value="All Users">All Platform Users</option>
                <option value="Students Only">Students Only</option>
                <option value="Faculty Only">Faculty Only</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Message Body</label>
              <textarea rows="4" required className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-600" />
            </div>

            <div className="pt-4 border-t border-gray-100 flex justify-end gap-2">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 border border-gray-300 text-xs font-bold rounded-xl text-gray-700">Cancel</button>
              <button type="submit" className="px-4 py-2 bg-blue-600 text-xs font-bold rounded-xl text-white hover:bg-blue-700">Send Broadcast</button>
            </div>
          </form>
        </Modal>
      )}

    </div>
  );
}
