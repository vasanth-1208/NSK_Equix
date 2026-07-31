import React, { useEffect, useState } from 'react';
import { 
  fetchStudents, fetchStudentDetails, createStudent, updateStudent, deleteStudent 
} from '../api/client';
import Modal from '../components/Modal';
import { 
  Search, Plus, Eye, Edit, Trash2, UserX, Award, Zap, 
  CheckCircle, BookOpen, Clock, AlertTriangle, ShieldCheck, Trophy, Sparkles
} from 'lucide-react';

export default function StudentManagement() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [gradeFilter, setGradeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  // Modal States
  const [profileModal, setProfileModal] = useState({ open: false, student: null });
  const [formModal, setFormModal] = useState({ open: false, mode: 'create', data: null });

  // Form State
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', department: 'Mathematics & CS', grade: 'Grade 12', status: 'Active'
  });

  const loadStudents = () => {
    setLoading(true);
    fetchStudents()
      .then(res => {
        if (res.success) setStudents(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const handleViewProfile = (id) => {
    fetchStudentDetails(id).then(res => {
      if (res.success) {
        setProfileModal({ open: true, student: res.data });
      }
    });
  };

  const handleOpenCreate = () => {
    setFormData({ name: '', email: '', phone: '', department: 'Mathematics & CS', grade: 'Grade 12', status: 'Active' });
    setFormModal({ open: true, mode: 'create', data: null });
  };

  const handleOpenEdit = (stu) => {
    setFormData({
      name: stu.name,
      email: stu.email,
      phone: stu.phone || '',
      department: stu.department,
      grade: stu.grade,
      status: stu.status
    });
    setFormModal({ open: true, mode: 'edit', data: stu });
  };

  const handleSubmitForm = (e) => {
    e.preventDefault();
    if (formModal.mode === 'create') {
      createStudent(formData).then(res => {
        if (res.success) {
          loadStudents();
          setFormModal({ open: false, mode: 'create', data: null });
        }
      });
    } else {
      updateStudent(formModal.data.id, formData).then(res => {
        if (res.success) {
          loadStudents();
          setFormModal({ open: false, mode: 'create', data: null });
        }
      });
    }
  };

  const handleDeactivate = (id, currentStatus) => {
    const newStatus = currentStatus === 'Active' ? 'Inactive' : 'Active';
    updateStudent(id, { status: newStatus }).then(() => loadStudents());
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this student record?')) {
      deleteStudent(id).then(() => loadStudents());
    }
  };

  // Filter Logic
  const filteredStudents = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || 
                          s.student_id.toLowerCase().includes(search.toLowerCase()) ||
                          s.email.toLowerCase().includes(search.toLowerCase());
    const matchesDept = deptFilter === 'All' || s.department === deptFilter;
    const matchesGrade = gradeFilter === 'All' || s.grade === gradeFilter;
    const matchesStatus = statusFilter === 'All' || s.status === statusFilter;
    return matchesSearch && matchesDept && matchesGrade && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Top Header Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 card-eq p-5">
        <div>
          <h2 className="text-lg font-extrabold text-gray-900">Student Directory & Profiles</h2>
          <p className="text-xs text-gray-500">Manage enrolled mathematics students, academic achievements, and strengths.</p>
        </div>

        <button 
          onClick={handleOpenCreate}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 transition-colors self-start md:self-auto"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          Enroll New Student
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3">
        <div className="md:col-span-2 relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input 
            type="text"
            placeholder="Filter by Student ID, Name, or Email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white border border-gray-200 rounded-xl pl-9 pr-4 py-2 text-xs font-medium text-gray-900 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 outline-none"
          />
        </div>

        <select 
          value={deptFilter} 
          onChange={(e) => setDeptFilter(e.target.value)}
          className="bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-medium text-gray-700 outline-none focus:ring-2 focus:ring-blue-500/20"
        >
          <option value="All">All Departments</option>
          <option value="Mathematics & CS">Mathematics & CS</option>
          <option value="Applied Mathematics">Applied Mathematics</option>
          <option value="Pure Mathematics">Pure Mathematics</option>
          <option value="Physics & Math">Physics & Math</option>
          <option value="Statistics & Data Science">Statistics & Data Science</option>
        </select>

        <select 
          value={gradeFilter} 
          onChange={(e) => setGradeFilter(e.target.value)}
          className="bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-medium text-gray-700 outline-none focus:ring-2 focus:ring-blue-500/20"
        >
          <option value="All">All Grades</option>
          <option value="Grade 10">Grade 10</option>
          <option value="Grade 11">Grade 11</option>
          <option value="Grade 12">Grade 12</option>
        </select>

        <select 
          value={statusFilter} 
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-medium text-gray-700 outline-none focus:ring-2 focus:ring-blue-500/20"
        >
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      {/* Complete Student Datatable */}
      <div className="card-eq overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-200 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                <th className="py-3.5 px-4">Student ID & Name</th>
                <th className="py-3.5 px-4">Contact</th>
                <th className="py-3.5 px-4">Department & Grade</th>
                <th className="py-3.5 px-4">Enrolled</th>
                <th className="py-3.5 px-4">Avg Score</th>
                <th className="py-3.5 px-4">Completion</th>
                <th className="py-3.5 px-4">Streak & Rank</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs">
              {loading ? (
                <tr>
                  <td colSpan="9" className="p-8 text-center text-gray-500">Loading student records...</td>
                </tr>
              ) : filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan="9" className="p-8 text-center text-gray-500">No students matching filters found.</td>
                </tr>
              ) : (
                filteredStudents.map((s) => (
                  <tr key={s.id} className="hover:bg-blue-50/40 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img 
                          src={s.photo || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"} 
                          alt={s.name}
                          className="w-9 h-9 rounded-full object-cover border border-blue-200" 
                        />
                        <div>
                          <p className="font-bold text-gray-900">{s.name}</p>
                          <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded border border-blue-100">{s.student_id}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <p className="text-gray-900 font-medium">{s.email}</p>
                      <p className="text-[10px] text-gray-500">{s.phone || 'N/A'}</p>
                    </td>
                    <td className="py-3 px-4">
                      <p className="font-semibold text-gray-900">{s.department}</p>
                      <span className="text-[10px] text-gray-500">{s.grade}</span>
                    </td>
                    <td className="py-3 px-4 font-bold text-gray-800">
                      {s.courses_enrolled_count} Courses
                    </td>
                    <td className="py-3 px-4">
                      <span className={`font-black ${s.average_score >= 90 ? 'text-emerald-600' : s.average_score >= 80 ? 'text-blue-600' : 'text-amber-600'}`}>
                        {s.average_score}%
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="w-24 bg-gray-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-blue-600 h-full rounded-full" style={{ width: `${s.completion_percentage}%` }} />
                      </div>
                      <span className="text-[10px] text-gray-500 font-semibold mt-0.5 block">{s.completion_percentage}%</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-amber-600 flex items-center gap-0.5">
                          <Zap className="w-3 h-3 fill-amber-500 text-amber-500" /> {s.streak_days}d
                        </span>
                        <span className="text-[10px] font-bold text-blue-700 bg-blue-100 px-1.5 py-0.5 rounded-full">
                          Rank #{s.current_rank}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={s.status === 'Active' ? 'badge-active' : 'badge-inactive'}>
                        {s.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button 
                          onClick={() => handleViewProfile(s.student_id)}
                          title="View Profile" 
                          className="p-1.5 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleOpenEdit(s)}
                          title="Edit Student" 
                          className="p-1.5 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDeactivate(s.id, s.status)}
                          title={s.status === 'Active' ? 'Deactivate' : 'Activate'} 
                          className="p-1.5 text-amber-600 hover:bg-amber-50 rounded-lg transition-colors"
                        >
                          <UserX className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDelete(s.id)}
                          title="Delete Student" 
                          className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* STUDENT PROFILE DETAILED MODAL */}
      {profileModal.open && profileModal.student && (
        <Modal 
          isOpen={profileModal.open} 
          onClose={() => setProfileModal({ open: false, student: null })}
          title={`Student Detailed Profile — ${profileModal.student.name}`}
          maxWidth="max-w-4xl"
        >
          <div className="space-y-6">
            {/* Header Profile Info */}
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-blue-50 border border-blue-100">
              <img 
                src={profileModal.student.photo} 
                alt={profileModal.student.name}
                className="w-16 h-16 rounded-2xl object-cover border-2 border-blue-600 shadow-md"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-extrabold text-gray-900">{profileModal.student.name}</h3>
                  <span className="text-xs font-black text-blue-700 bg-blue-200/80 px-2.5 py-1 rounded-full">
                    Rank #{profileModal.student.current_rank}
                  </span>
                </div>
                <p className="text-xs text-gray-600 mt-0.5">{profileModal.student.department} • {profileModal.student.grade}</p>
                <div className="flex items-center gap-4 mt-2 text-xs font-semibold text-gray-700">
                  <span>Email: {profileModal.student.email}</span>
                  <span>Phone: {profileModal.student.phone}</span>
                </div>
              </div>
            </div>

            {/* Performance Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-200">
                <span className="text-[10px] text-gray-500 font-bold uppercase">Average Score</span>
                <p className="text-lg font-black text-blue-600">{profileModal.student.average_score}%</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-200">
                <span className="text-[10px] text-gray-500 font-bold uppercase">Learning Streak</span>
                <p className="text-lg font-black text-amber-600 flex items-center gap-1">
                  <Zap className="w-4 h-4 fill-amber-500" /> {profileModal.student.streak_days} Days
                </p>
              </div>
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-200">
                <span className="text-[10px] text-gray-500 font-bold uppercase">Completion</span>
                <p className="text-lg font-black text-emerald-600">{profileModal.student.completion_percentage}%</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-xl border border-gray-200">
                <span className="text-[10px] text-gray-500 font-bold uppercase">Certificates</span>
                <p className="text-lg font-black text-purple-600">{profileModal.student.details?.certificates_count || 3} Earned</p>
              </div>
            </div>

            {/* Weak Topics vs Strong Topics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-100">
                <h4 className="text-xs font-bold text-emerald-900 flex items-center gap-1.5 mb-2">
                  <CheckCircle className="w-4 h-4 text-emerald-600" /> Strong Mathematics Topics
                </h4>
                <p className="text-xs text-emerald-800 font-medium">
                  {profileModal.student.details?.strong_topics || 'Linear Algebra, Calculus Series'}
                </p>
              </div>

              <div className="p-4 bg-rose-50/60 rounded-2xl border border-rose-100">
                <h4 className="text-xs font-bold text-rose-900 flex items-center gap-1.5 mb-2">
                  <AlertTriangle className="w-4 h-4 text-rose-600" /> Weak Topics needing Practice
                </h4>
                <p className="text-xs text-rose-800 font-medium">
                  {profileModal.student.details?.weak_topics || 'Topology, Complex Analysis'}
                </p>
              </div>
            </div>

            {/* Quiz History & Enrolled Courses */}
            <div>
              <h4 className="text-sm font-bold text-gray-900 mb-2">Quiz & Assessment History</h4>
              <div className="space-y-2">
                {(profileModal.student.quizHistory || []).map((q, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-gray-50 border border-gray-200 text-xs">
                    <span className="font-semibold text-gray-800">{q.title}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-gray-500">{q.date}</span>
                      <span className="font-bold text-blue-600">{q.score}%</span>
                      <span className="badge-active">{q.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </Modal>
      )}

      {/* CREATE / EDIT STUDENT FORM MODAL */}
      {formModal.open && (
        <Modal
          isOpen={formModal.open}
          onClose={() => setFormModal({ open: false, mode: 'create', data: null })}
          title={formModal.mode === 'create' ? 'Enroll New Student' : 'Edit Student Details'}
        >
          <form onSubmit={handleSubmitForm} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Full Student Name</label>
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

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Department</label>
                <select 
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-600"
                >
                  <option value="Mathematics & CS">Mathematics & CS</option>
                  <option value="Applied Mathematics">Applied Mathematics</option>
                  <option value="Pure Mathematics">Pure Mathematics</option>
                  <option value="Physics & Math">Physics & Math</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Grade Level</label>
                <select 
                  value={formData.grade}
                  onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                  className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-600"
                >
                  <option value="Grade 10">Grade 10</option>
                  <option value="Grade 11">Grade 11</option>
                  <option value="Grade 12">Grade 12</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Account Status</label>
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
                className="px-4 py-2 border border-gray-300 text-xs font-bold rounded-xl text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="px-4 py-2 bg-blue-600 text-xs font-bold rounded-xl text-white hover:bg-blue-700"
              >
                {formModal.mode === 'create' ? 'Save & Enroll Student' : 'Update Student Record'}
              </button>
            </div>
          </form>
        </Modal>
      )}

    </div>
  );
}
