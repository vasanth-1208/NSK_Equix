import React, { useEffect, useState } from 'react';
import { fetchCourses, createCourse, updateCourse, publishCourse, archiveCourse, duplicateCourse, deleteCourse } from '../api/client';
import Modal from '../components/Modal';
import { Search, Plus, BookOpen, Copy, Eye, Edit, Trash2, CheckCircle, Archive, Award, Users, BookMarked, Sparkles } from 'lucide-react';

export default function CourseManagement() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [gradeFilter, setGradeFilter] = useState('All');
  const [difficultyFilter, setDifficultyFilter] = useState('All');

  // Modal State
  const [formModal, setFormModal] = useState({ open: false, mode: 'create', data: null });
  const [formData, setFormData] = useState({
    name: '', description: '', grade: 'Grade 12', difficulty: 'Intermediate', status: 'Published'
  });

  const loadCourses = () => {
    setLoading(true);
    fetchCourses()
      .then(res => {
        if (res.success) setCourses(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const handleOpenCreate = () => {
    setFormData({ name: '', description: '', grade: 'Grade 12', difficulty: 'Intermediate', status: 'Published' });
    setFormModal({ open: true, mode: 'create', data: null });
  };

  const handleOpenEdit = (c) => {
    setFormData({
      name: c.name, description: c.description, grade: c.grade, difficulty: c.difficulty, status: c.status
    });
    setFormModal({ open: true, mode: 'edit', data: c });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formModal.mode === 'create') {
      createCourse(formData).then(res => {
        if (res.success) {
          loadCourses();
          setFormModal({ open: false, mode: 'create', data: null });
        }
      });
    } else {
      updateCourse(formModal.data.id, formData).then(res => {
        if (res.success) {
          loadCourses();
          setFormModal({ open: false, mode: 'create', data: null });
        }
      });
    }
  };

  const handlePublish = (id) => publishCourse(id).then(() => loadCourses());
  const handleArchive = (id) => archiveCourse(id).then(() => loadCourses());
  const handleDuplicate = (id) => duplicateCourse(id).then(() => loadCourses());
  const handleDelete = (id) => {
    if (window.confirm('Delete this course?')) deleteCourse(id).then(() => loadCourses());
  };

  const filteredCourses = courses.filter(c => {
    const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) || 
                          c.course_code.toLowerCase().includes(search.toLowerCase());
    const matchesGrade = gradeFilter === 'All' || c.grade === gradeFilter;
    const matchesDiff = difficultyFilter === 'All' || c.difficulty === difficultyFilter;
    return matchesSearch && matchesGrade && matchesDiff;
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 card-eq p-5">
        <div>
          <h2 className="text-lg font-extrabold text-gray-900">Mathematics Curriculum & Course Directory</h2>
          <p className="text-xs text-gray-500">Create, publish, archive, and configure mathematics courses from Grade 10 to Olympiad level.</p>
        </div>

        <button 
          onClick={handleOpenCreate}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          Create New Course
        </button>
      </div>

      {/* Filter Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="relative sm:col-span-1">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input 
            type="text"
            placeholder="Search Course Name or Code..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white border border-gray-200 rounded-xl pl-9 pr-4 py-2 text-xs font-medium outline-none focus:ring-2 focus:ring-blue-500/20"
          />
        </div>

        <select 
          value={gradeFilter} 
          onChange={(e) => setGradeFilter(e.target.value)}
          className="bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-medium text-gray-700 outline-none"
        >
          <option value="All">All Grades</option>
          <option value="Grade 10">Grade 10</option>
          <option value="Grade 11">Grade 11</option>
          <option value="Grade 12">Grade 12</option>
        </select>

        <select 
          value={difficultyFilter} 
          onChange={(e) => setDifficultyFilter(e.target.value)}
          className="bg-white border border-gray-200 rounded-xl px-3 py-2 text-xs font-medium text-gray-700 outline-none"
        >
          <option value="All">All Difficulty Levels</option>
          <option value="Beginner">Beginner</option>
          <option value="Intermediate">Intermediate</option>
          <option value="Advanced">Advanced</option>
          <option value="Olympiad">Olympiad</option>
        </select>
      </div>

      {/* Course Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full p-8 text-center text-gray-500">Loading courses catalog...</div>
        ) : filteredCourses.map((c) => (
          <div key={c.id} className="card-eq overflow-hidden flex flex-col justify-between group">
            <div>
              {/* Thumbnail Container */}
              <div className="h-40 relative overflow-hidden bg-gray-100">
                <img 
                  src={c.thumbnail || "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&auto=format&fit=crop&q=80"} 
                  alt={c.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-1 bg-white/90 backdrop-blur-xs font-black text-[10px] text-blue-700 rounded-lg shadow-xs">
                  {c.course_code}
                </span>

                <span className={`absolute top-3 right-3 px-2.5 py-1 font-extrabold text-[10px] rounded-lg shadow-xs ${
                  c.difficulty === 'Olympiad' ? 'bg-amber-500 text-white' :
                  c.difficulty === 'Advanced' ? 'bg-purple-600 text-white' :
                  c.difficulty === 'Intermediate' ? 'bg-blue-600 text-white' : 'bg-emerald-600 text-white'
                }`}>
                  {c.difficulty}
                </span>

                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[10px] font-bold text-blue-200 uppercase">{c.grade}</span>
                  <h3 className="text-sm font-extrabold line-clamp-1">{c.name}</h3>
                </div>
              </div>

              {/* Body */}
              <div className="p-5 space-y-3">
                <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">{c.description}</p>
                
                <div className="grid grid-cols-3 gap-2 py-2 border-y border-gray-100 text-center text-xs">
                  <div>
                    <span className="block text-[10px] text-gray-400 font-bold uppercase">Lessons</span>
                    <span className="font-extrabold text-gray-900">{c.lessons_count}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-gray-400 font-bold uppercase">Exercises</span>
                    <span className="font-extrabold text-gray-900">{c.exercises_count}</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-gray-400 font-bold uppercase">Enrolled</span>
                    <span className="font-extrabold text-blue-600">{c.students_enrolled}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs pt-1">
                  <span className="text-[11px] text-gray-500">By {c.created_by}</span>
                  <span className="font-bold text-emerald-600">{c.completion_rate}% Completion</span>
                </div>
              </div>
            </div>

            {/* Card Actions Footer */}
            <div className="px-5 py-3 bg-gray-50/80 border-t border-gray-100 flex items-center justify-between">
              <span className={c.status === 'Published' ? 'badge-published' : 'badge-inactive'}>
                {c.status}
              </span>

              <div className="flex items-center gap-1">
                <button 
                  onClick={() => handleDuplicate(c.id)}
                  title="Duplicate Course" 
                  className="p-1.5 text-gray-600 hover:bg-gray-200/60 rounded-lg"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
                <button 
                  onClick={() => handleOpenEdit(c)}
                  title="Edit Course" 
                  className="p-1.5 text-blue-600 hover:bg-blue-100 rounded-lg"
                >
                  <Edit className="w-3.5 h-3.5" />
                </button>

                {c.status === 'Published' ? (
                  <button 
                    onClick={() => handleArchive(c.id)}
                    title="Archive Course" 
                    className="p-1.5 text-amber-600 hover:bg-amber-50 rounded-lg"
                  >
                    <Archive className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button 
                    onClick={() => handlePublish(c.id)}
                    title="Publish Course" 
                    className="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg"
                  >
                    <CheckCircle className="w-3.5 h-3.5" />
                  </button>
                )}

                <button 
                  onClick={() => handleDelete(c.id)}
                  title="Delete Course" 
                  className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* CREATE / EDIT COURSE MODAL */}
      {formModal.open && (
        <Modal
          isOpen={formModal.open}
          onClose={() => setFormModal({ open: false, mode: 'create', data: null })}
          title={formModal.mode === 'create' ? 'Create New Mathematics Course' : 'Edit Course Parameters'}
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Course Title</label>
              <input 
                type="text" 
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Description</label>
              <textarea 
                rows="3"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-600"
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Grade Level</label>
                <select 
                  value={formData.grade}
                  onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                  className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none"
                >
                  <option value="Grade 10">Grade 10</option>
                  <option value="Grade 11">Grade 11</option>
                  <option value="Grade 12">Grade 12</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Difficulty</label>
                <select 
                  value={formData.difficulty}
                  onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                  className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                  <option value="Olympiad">Olympiad</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Status</label>
                <select 
                  value={formData.status}
                  onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                  className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none"
                >
                  <option value="Published">Published</option>
                  <option value="Draft">Draft</option>
                  <option value="Archived">Archived</option>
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
                {formModal.mode === 'create' ? 'Create & Publish' : 'Update Course'}
              </button>
            </div>
          </form>
        </Modal>
      )}

    </div>
  );
}
