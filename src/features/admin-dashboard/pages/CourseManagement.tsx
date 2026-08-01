import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  Plus,
  Search,
  Edit,
  Trash2,
  ChevronDown,
  ChevronRight,
  Layers,
  FileText,
  Sparkles,
  X
} from 'lucide-react';
import type { Course, DifficultyLevel, CourseStatus } from '../types';

interface CourseManagementProps {
  courses: Course[];
  setCourses: React.Dispatch<React.SetStateAction<Course[]>>;
}

export const CourseManagement: React.FC<CourseManagementProps> = ({ courses, setCourses }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [expandedCourseId, setExpandedCourseId] = useState<string | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);

  const [formName, setFormName] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formDifficulty, setFormDifficulty] = useState<DifficultyLevel>('Intermediate');
  const [formDuration, setFormDuration] = useState('40 Hours');
  const [formLessonCount, setFormLessonCount] = useState(12);
  const [formExerciseCount, setFormExerciseCount] = useState(60);
  const [formThumbnail, setFormThumbnail] = useState('https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80');

  const handleOpenCreateModal = () => {
    setEditingCourse(null);
    setFormName('');
    setFormDescription('');
    setFormDifficulty('Intermediate');
    setFormDuration('40 Hours');
    setFormLessonCount(12);
    setFormExerciseCount(60);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (course: Course) => {
    setEditingCourse(course);
    setFormName(course.name);
    setFormDescription(course.description);
    setFormDifficulty(course.difficulty);
    setFormDuration(course.estimatedDuration);
    setFormLessonCount(course.lessonCount);
    setFormExerciseCount(course.exerciseCount);
    setFormThumbnail(course.thumbnailUrl);
    setIsModalOpen(true);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setFormThumbnail(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim()) return;

    if (editingCourse) {
      setCourses((prev) =>
        prev.map((c) =>
          c.id === editingCourse.id
            ? {
                ...c,
                name: formName,
                description: formDescription,
                difficulty: formDifficulty,
                estimatedDuration: formDuration,
                lessonCount: formLessonCount,
                exerciseCount: formExerciseCount,
                thumbnailUrl: formThumbnail,
                updatedAt: new Date().toISOString(),
              }
            : c
        )
      );
    } else {
      const newCourse: Course = {
        id: `crs-${Date.now()}`,
        name: formName,
        thumbnailUrl: formThumbnail,
        description: formDescription,
        difficulty: formDifficulty,
        estimatedDuration: formDuration,
        lessonCount: formLessonCount,
        exerciseCount: formExerciseCount,
        status: 'Draft',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        modules: []
      };
      setCourses((prev) => [newCourse, ...prev]);
    }
    setIsModalOpen(false);
  };

  const handleDeleteCourse = (id: string) => {
    if (confirm('Are you sure you want to delete this course from the database?')) {
      setCourses((prev) => prev.filter((c) => c.id !== id));
    }
  };

  const handleToggleStatus = (id: string, newStatus: CourseStatus) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status: newStatus, updatedAt: new Date().toISOString() } : c))
    );
  };

  const filteredCourses = courses.filter((course) => {
    const matchesQuery = course.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDifficulty = selectedDifficulty === 'All' || course.difficulty === selectedDifficulty;
    const matchesStatus = selectedStatus === 'All' || course.status === selectedStatus;
    return matchesQuery && matchesDifficulty && matchesStatus;
  });

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            <BookOpen className="w-6 h-6 text-blue-600" /> EquiX Course Manager
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
            Create and manage courses, module hierarchies, lessons, and topic assignments.
          </p>
        </div>
        <button
          onClick={handleOpenCreateModal}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[12.5px] bg-blue-600 text-white font-bold text-xs shadow-sm hover:bg-blue-700 transition-all"
        >
          <Plus className="w-4 h-4" /> Create New Course
        </button>
      </div>

      <div className="p-4 rounded-[12.5px] white-card flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search courses..."
            className="w-full bg-slate-50 text-slate-900 text-xs pl-10 pr-4 py-2 rounded-[12.5px] border border-slate-200 focus:outline-none focus:border-blue-600"
          />
        </div>

        <div className="flex items-center gap-3">
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="bg-slate-50 text-slate-700 text-xs px-3 py-2 rounded-[12.5px] border border-slate-200 focus:outline-none"
          >
            <option value="All">All Difficulties</option>
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="bg-slate-50 text-slate-700 text-xs px-3 py-2 rounded-[12.5px] border border-slate-200 focus:outline-none"
          >
            <option value="All">All Statuses</option>
            <option value="Draft">Draft</option>
            <option value="Published">Published</option>
            <option value="Archived">Archived</option>
          </select>
        </div>
      </div>

      {filteredCourses.length === 0 ? (
        <div className="p-12 text-center rounded-[12.5px] white-card space-y-4">
          <BookOpen className="w-12 h-12 text-blue-600 mx-auto opacity-80" />
          <h3 className="text-base font-bold text-slate-900">No courses found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            There are currently no courses created. Click the button below to create your first dynamic course.
          </p>
          <button
            onClick={handleOpenCreateModal}
            className="px-5 py-2.5 rounded-[12.5px] bg-blue-600 text-white font-bold text-xs shadow-sm hover:bg-blue-700"
          >
            Create course
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => {
            const isExpanded = expandedCourseId === course.id;
            return (
              <motion.div
                key={course.id}
                layout
                className="rounded-[12.5px] white-card overflow-hidden flex flex-col justify-between transition-all duration-200 hover:shadow-md hover:border-blue-200"
              >
                <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                  <img
                    src={course.thumbnailUrl}
                    alt={course.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold shadow-sm border ${
                        course.status === 'Published'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : course.status === 'Draft'
                          ? 'bg-sky-50 text-sky-700 border-sky-200'
                          : 'bg-slate-100 text-slate-600 border-slate-200'
                      }`}
                    >
                      {course.status}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3">
                    <span className="px-2.5 py-1 rounded-[12.5px] text-[11px] font-semibold bg-white/90 text-slate-900 border border-slate-200 shadow-sm">
                      {course.difficulty}
                    </span>
                  </div>
                </div>

                <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-extrabold text-slate-900 line-clamp-1">{course.name}</h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2">{course.description}</p>
                  </div>

                  <div className="grid grid-cols-3 gap-2 py-2.5 border-y border-slate-100 text-center text-xs">
                    <div>
                      <span className="text-slate-400 block text-[10px]">Lessons</span>
                      <span className="font-bold text-slate-900">{course.lessonCount}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Exercises</span>
                      <span className="font-bold text-slate-900">{course.exerciseCount}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px]">Duration</span>
                      <span className="font-bold text-slate-900">{course.estimatedDuration}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setExpandedCourseId(isExpanded ? null : course.id)}
                    className="w-full py-2 px-3 rounded-[12.5px] bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-100 flex items-center justify-between transition-colors"
                  >
                    <span className="flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-blue-600" /> Structure (Modules → Lessons)
                    </span>
                    {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                  </button>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden space-y-2 pt-2 text-xs border-t border-slate-100"
                      >
                        <div className="p-3 bg-slate-50 rounded-[12.5px] space-y-2 border border-slate-200">
                          <p className="font-bold text-blue-600 flex items-center gap-1.5">
                            <Layers className="w-3.5 h-3.5" /> Module 1: Foundations
                          </p>
                          <ul className="pl-4 space-y-1 text-slate-600 border-l border-slate-200">
                            <li className="flex items-center gap-1.5 text-slate-800">
                              <FileText className="w-3 h-3 text-blue-500" /> Lesson 1.1: Core Concepts
                            </li>
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleOpenEditModal(course)}
                        className="p-1.5 rounded-[12.5px] bg-slate-100 text-slate-700 hover:bg-slate-200"
                        title="Edit Course"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteCourse(course.id)}
                        className="p-1.5 rounded-[12.5px] bg-rose-50 text-rose-600 hover:bg-rose-100"
                        title="Delete Course"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {course.status !== 'Published' && (
                        <button
                          onClick={() => handleToggleStatus(course.id, 'Published')}
                          className="px-2.5 py-1 rounded-[12.5px] bg-emerald-50 text-emerald-700 text-[11px] font-bold border border-emerald-200 hover:bg-emerald-100"
                        >
                          Publish
                        </button>
                      )}
                      {course.status !== 'Archived' && (
                        <button
                          onClick={() => handleToggleStatus(course.id, 'Archived')}
                          className="px-2.5 py-1 rounded-[12.5px] bg-slate-100 text-slate-600 text-[11px] font-semibold hover:bg-slate-200"
                        >
                          Archive
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white border border-slate-200 w-full max-w-xl rounded-[12.5px] p-6 space-y-6 shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-blue-600" />
                  {editingCourse ? 'Edit Course Details' : 'Create New Course'}
                </h2>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveCourse} className="space-y-4 text-xs">
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Course Title *</label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g. Multivariable Calculus & Matrix Algebra"
                    className="w-full bg-slate-50 border border-slate-200 rounded-[12.5px] p-2.5 text-slate-900 focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Course Thumbnail Image</label>
                  <div className="flex items-center gap-4">
                    <img src={formThumbnail} alt="Thumbnail preview" className="w-20 h-14 rounded-[12.5px] object-cover border border-slate-200" />
                    <div className="flex-1">
                      <input
                        type="file"
                        accept="image/png, image/jpeg, image/webp"
                        onChange={handleImageUpload}
                        className="text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-[12.5px] file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100 cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Course Description</label>
                  <textarea
                    rows={3}
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    placeholder="Overview of mathematical concepts covered..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-[12.5px] p-2.5 text-slate-900 focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Difficulty Level</label>
                    <select
                      value={formDifficulty}
                      onChange={(e) => setFormDifficulty(e.target.value as DifficultyLevel)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-[12.5px] p-2.5 text-slate-900"
                    >
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Lesson Count</label>
                    <input
                      type="number"
                      value={formLessonCount}
                      onChange={(e) => setFormLessonCount(Number(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-[12.5px] p-2.5 text-slate-900"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Exercise Count</label>
                    <input
                      type="number"
                      value={formExerciseCount}
                      onChange={(e) => setFormExerciseCount(Number(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-[12.5px] p-2.5 text-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-1">Estimated Duration</label>
                  <input
                    type="text"
                    value={formDuration}
                    onChange={(e) => setFormDuration(e.target.value)}
                    placeholder="e.g. 45 Hours"
                    className="w-full bg-slate-50 border border-slate-200 rounded-[12.5px] p-2.5 text-slate-900"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 rounded-[12.5px] bg-slate-100 text-slate-600 hover:bg-slate-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-[12.5px] bg-blue-600 text-white font-bold hover:bg-blue-700 shadow-sm"
                  >
                    {editingCourse ? 'Save Changes' : 'Create Course'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};



