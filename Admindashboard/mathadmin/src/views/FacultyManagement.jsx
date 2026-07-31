import React, { useEffect, useState } from 'react';
import { fetchFaculty, createFaculty, updateFaculty, deleteFaculty } from '../api/client';
import Modal from '../components/Modal';
import { Search, Plus, Eye, Edit, Trash2, Key, BookOpen, UploadCloud, Users, CheckCircle, ShieldAlert } from 'lucide-react';

export default function FacultyManagement() {
  const [faculty, setFaculty] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');

  // Modal States
  const [profileModal, setProfileModal] = useState({ open: false, data: null });
  const [formModal, setFormModal] = useState({ open: false, mode: 'create', data: null });
  const [assignModal, setAssignModal] = useState({ open: false, data: null });

  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', department: 'Pure Mathematics', status: 'Active'
  });

  const loadFaculty = () => {
    setLoading(true);
    fetchFaculty()
      .then(res => {
        if (res.success) setFaculty(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    loadFaculty();
  }, []);

  const handleOpenCreate = () => {
    setFormData({ name: '', email: '', phone: '', department: 'Pure Mathematics', status: 'Active' });
    setFormModal({ open: true, mode: 'create', data: null });
  };

  const handleOpenEdit = (f) => {
    setFormData({
      name: f.name, email: f.email, phone: f.phone || '', department: f.department, status: f.status
    });
    setFormModal({ open: true, mode: 'edit', data: f });
  };

  const handleSubmitForm = (e) => {
    e.preventDefault();
    if (formModal.mode === 'create') {
      createFaculty(formData).then(res => {
        if (res.success) {
          loadFaculty();
          setFormModal({ open: false, mode: 'create', data: null });
        }
      });
    } else {
      updateFaculty(formModal.data.id, formData).then(res => {
        if (res.success) {
          loadFaculty();
          setFormModal({ open: false, mode: 'create', data: null });
        }
      });
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this faculty member?')) {
      deleteFaculty(id).then(() => loadFaculty());
    }
  };

  const filteredFaculty = faculty.filter(f => {
    const matchesSearch = f.name.toLowerCase().includes(search.toLowerCase()) || 
                          f.faculty_id.toLowerCase().includes(search.toLowerCase()) ||
                          f.email.toLowerCase().includes(search.toLowerCase());
    const matchesDept = deptFilter === 'All' || f.department === deptFilter;
    return matchesSearch && matchesDept;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 card-eq p-5">
        <div>
          <h2 className="text-lg font-extrabold text-gray-900">Faculty Roster & Course Assignments</h2>
          <p className="text-xs text-gray-500">Manage mathematics professors, course authoring roles, and uploaded datasets.</p>
        </div>

        <button 
          onClick={handleOpenCreate}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 transition-colors"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          Add Faculty Professor
        </button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="sm:col-span-2 relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input 
            type="text"
            placeholder="Search Faculty ID, Name, Email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white border border-gray-200 rounded-xl pl-9 pr-4 py-2 text-xs font-medium outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <select 
          value={deptFilter} 
          onChange={(e) => setDeptFilter(e.target.value)}
          className="bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-medium text-gray-700 outline-none focus:ring-2 focus:ring-blue-500/20"
        >
          <option value="All">All Academic Departments</option>
          <option value="Pure Mathematics">Pure Mathematics</option>
          <option value="Geometry & Topology">Geometry & Topology</option>
          <option value="Applied Mathematics">Applied Mathematics</option>
          <option value="Number Theory">Number Theory</option>
          <option value="Computational Math">Computational Math</option>
          <option value="Discrete Mathematics">Discrete Mathematics</option>
        </select>
      </div>

      {/* Faculty Datatable */}
      <div className="card-eq overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-200 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                <th className="py-3.5 px-4">Faculty ID & Name</th>
                <th className="py-3.5 px-4">Department</th>
                <th className="py-3.5 px-4">Courses Assigned</th>
                <th className="py-3.5 px-4">Students Taught</th>
                <th className="py-3.5 px-4">Datasets Uploaded</th>
                <th className="py-3.5 px-4">Assignments</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs">
              {loading ? (
                <tr>
                  <td colSpan="8" className="p-8 text-center text-gray-500">Loading faculty records...</td>
                </tr>
              ) : filteredFaculty.map((f) => (
                <tr key={f.id} className="hover:bg-blue-50/40 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img 
                        src={f.photo || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"} 
                        alt={f.name}
                        className="w-9 h-9 rounded-full object-cover border border-blue-200" 
                      />
                      <div>
                        <p className="font-bold text-gray-900">{f.name}</p>
                        <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100">{f.faculty_id}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <p className="font-semibold text-gray-900">{f.department}</p>
                    <p className="text-[10px] text-gray-500">{f.email}</p>
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-black text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">{f.courses_assigned_count} Courses</span>
                  </td>
                  <td className="py-3 px-4 font-bold text-gray-800">
                    {f.students_count} Students
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-bold text-gray-700 flex items-center gap-1">
                      <UploadCloud className="w-3.5 h-3.5 text-blue-500" /> {f.datasets_uploaded_count}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-semibold text-gray-700">
                    {f.assignments_created_count} Quizzes
                  </td>
                  <td className="py-3 px-4">
                    <span className={f.status === 'Active' ? 'badge-active' : 'badge-inactive'}>
                      {f.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="flex items-center justify-end gap-1">
                      <button 
                        onClick={() => setProfileModal({ open: true, data: f })}
                        title="View Faculty Profile" 
                        className="p-1.5 text-blue-600 hover:bg-blue-100 rounded-lg"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleOpenEdit(f)}
                        title="Edit Professor" 
                        className="p-1.5 text-gray-600 hover:bg-gray-100 rounded-lg"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => setAssignModal({ open: true, data: f })}
                        title="Assign Courses" 
                        className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg"
                      >
                        <BookOpen className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => alert(`Password reset link dispatched to ${f.email}`)}
                        title="Reset Password" 
                        className="p-1.5 text-amber-600 hover:bg-amber-50 rounded-lg"
                      >
                        <Key className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(f.id)}
                        title="Delete Faculty" 
                        className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* FACULTY PROFILE MODAL */}
      {profileModal.open && profileModal.data && (
        <Modal
          isOpen={profileModal.open}
          onClose={() => setProfileModal({ open: false, data: null })}
          title={`Faculty Details — ${profileModal.data.name}`}
        >
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-2xl border border-blue-100">
              <img 
                src={profileModal.data.photo} 
                alt={profileModal.data.name} 
                className="w-16 h-16 rounded-2xl object-cover border-2 border-blue-600"
              />
              <div>
                <h3 className="text-base font-extrabold text-gray-900">{profileModal.data.name}</h3>
                <p className="text-xs text-blue-700 font-bold">{profileModal.data.department} Professor</p>
                <p className="text-xs text-gray-600 mt-1">{profileModal.data.email} • {profileModal.data.phone}</p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-200">
                <span className="text-[10px] text-gray-500 font-bold">Assigned Courses</span>
                <p className="text-base font-black text-blue-600">{profileModal.data.courses_assigned_count}</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-200">
                <span className="text-[10px] text-gray-500 font-bold">Datasets Uploaded</span>
                <p className="text-base font-black text-emerald-600">{profileModal.data.datasets_uploaded_count}</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-200">
                <span className="text-[10px] text-gray-500 font-bold">Students Taught</span>
                <p className="text-base font-black text-purple-600">{profileModal.data.students_count}</p>
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* CREATE / EDIT FACULTY FORM MODAL */}
      {formModal.open && (
        <Modal
          isOpen={formModal.open}
          onClose={() => setFormModal({ open: false, mode: 'create', data: null })}
          title={formModal.mode === 'create' ? 'Add New Faculty Member' : 'Edit Faculty Details'}
        >
          <form onSubmit={handleSubmitForm} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Professor Name</label>
              <input 
                type="text" 
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-600"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Email Address</label>
                <input 
                  type="email" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-600"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Phone Number</label>
                <input 
                  type="text" 
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Department</label>
                <select 
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-600"
                >
                  <option value="Pure Mathematics">Pure Mathematics</option>
                  <option value="Geometry & Topology">Geometry & Topology</option>
                  <option value="Applied Mathematics">Applied Mathematics</option>
                  <option value="Number Theory">Number Theory</option>
                  <option value="Computational Math">Computational Math</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Status</label>
                <select 
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-600"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 flex justify-end gap-2">
              <button 
                type="button" 
                onClick={() => setFormModal({ open: false, mode: 'create', data: null })}
                className="px-4 py-2 border border-gray-300 text-xs font-bold rounded-xl text-gray-700"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="px-4 py-2 bg-blue-600 text-xs font-bold rounded-xl text-white hover:bg-blue-700"
              >
                {formModal.mode === 'create' ? 'Save Faculty' : 'Update Record'}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {/* ASSIGN COURSES MODAL */}
      {assignModal.open && assignModal.data && (
        <Modal
          isOpen={assignModal.open}
          onClose={() => setAssignModal({ open: false, data: null })}
          title={`Assign Courses — ${assignModal.data.name}`}
        >
          <div className="space-y-4">
            <p className="text-xs text-gray-600">Select mathematics courses to assign to {assignModal.data.name}:</p>
            <div className="space-y-2">
              {['MATH-101 Advanced Calculus', 'MATH-102 Linear Algebra', 'MATH-105 Differential Equations', 'MATH-107 Number Theory'].map((c, i) => (
                <label key={i} className="flex items-center gap-3 p-2.5 rounded-xl border border-gray-200 hover:bg-blue-50 cursor-pointer">
                  <input type="checkbox" defaultChecked={i < 2} className="w-4 h-4 text-blue-600 rounded" />
                  <span className="text-xs font-bold text-gray-800">{c}</span>
                </label>
              ))}
            </div>

            <div className="pt-4 border-t border-gray-100 flex justify-end gap-2">
              <button 
                onClick={() => {
                  alert('Course assignment updated successfully.');
                  setAssignModal({ open: false, data: null });
                }}
                className="px-4 py-2 bg-blue-600 text-xs font-bold text-white rounded-xl"
              >
                Save Course Assignments
              </button>
            </div>
          </div>
        </Modal>
      )}

    </div>
  );
}
