import React, { useEffect, useState } from 'react';
import { fetchAssessments, createAssessment, deleteAssessment } from '../api/client';
import Modal from '../components/Modal';
import { 
  ClipboardCheck, Plus, Clock, Award, CheckCircle, AlertTriangle, 
  Trash2, ToggleLeft, ToggleRight, FileCheck, Layers
} from 'lucide-react';

export default function AssessmentManagement() {
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal state
  const [formModal, setFormModal] = useState(false);
  const [formData, setFormData] = useState({
    title: '', assessment_type: 'Quiz', course_name: 'Linear Algebra & Vector Spaces',
    total_questions: 15, duration_mins: 45, due_date: '2026-08-15'
  });

  const loadAssessments = () => {
    setLoading(true);
    fetchAssessments()
      .then(res => {
        if (res.success) setAssessments(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    loadAssessments();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    createAssessment(formData).then(res => {
      if (res.success) {
        loadAssessments();
        setFormModal(false);
      }
    });
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this assessment?')) {
      deleteAssessment(id).then(() => loadAssessments());
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 card-eq p-5">
        <div>
          <h2 className="text-lg font-extrabold text-gray-900">Assessment & Auto-Grading Center</h2>
          <p className="text-xs text-gray-500">Configure assignments, quizzes, and timed exams with symbolical auto-grading rules.</p>
        </div>

        <button 
          onClick={() => setFormModal(true)}
          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          Create New Assessment
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="card-eq p-4 border-l-4 border-l-blue-600">
          <span className="text-[10px] text-gray-400 font-bold uppercase">Total Active Assessments</span>
          <h4 className="text-xl font-black text-gray-900 mt-1">{assessments.length}</h4>
        </div>
        <div className="card-eq p-4 border-l-4 border-l-emerald-600">
          <span className="text-[10px] text-gray-400 font-bold uppercase">Auto-Grading Accuracy</span>
          <h4 className="text-xl font-black text-emerald-600 mt-1">99.8%</h4>
        </div>
        <div className="card-eq p-4 border-l-4 border-l-purple-600">
          <span className="text-[10px] text-gray-400 font-bold uppercase">Average Score</span>
          <h4 className="text-xl font-black text-purple-600 mt-1">87.4%</h4>
        </div>
        <div className="card-eq p-4 border-l-4 border-l-amber-600">
          <span className="text-[10px] text-gray-400 font-bold uppercase">Late Submissions</span>
          <h4 className="text-xl font-black text-amber-600 mt-1">19 Submissions</h4>
        </div>
      </div>

      {/* Assessment Table */}
      <div className="card-eq overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/80 border-b border-gray-200 text-[11px] font-bold text-gray-500 uppercase tracking-wider">
                <th className="py-3.5 px-4">Title & Type</th>
                <th className="py-3.5 px-4">Course Name</th>
                <th className="py-3.5 px-4">Questions & Duration</th>
                <th className="py-3.5 px-4">Submissions</th>
                <th className="py-3.5 px-4">Avg Score</th>
                <th className="py-3.5 px-4">Late Submissions</th>
                <th className="py-3.5 px-4">Auto-Grading</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs">
              {loading ? (
                <tr>
                  <td colSpan="8" className="p-8 text-center text-gray-500">Loading assessments...</td>
                </tr>
              ) : assessments.map((a) => (
                <tr key={a.id} className="hover:bg-blue-50/40 transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2.5">
                      <div className="p-2 rounded-xl bg-blue-50 text-blue-600 border border-blue-100">
                        <ClipboardCheck className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{a.title}</p>
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-100 text-blue-700">{a.assessment_type}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-semibold text-gray-800">{a.course_name}</td>
                  <td className="py-3 px-4">
                    <p className="font-bold text-gray-900">{a.total_questions} Questions</p>
                    <span className="text-[10px] text-gray-500">{a.duration_mins} Minutes</span>
                  </td>
                  <td className="py-3 px-4 font-bold text-gray-800">{a.total_submissions}</td>
                  <td className="py-3 px-4">
                    <span className="font-black text-emerald-600">{a.average_score}%</span>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`font-bold ${a.late_submissions > 0 ? 'text-amber-600' : 'text-gray-400'}`}>
                      {a.late_submissions} Late
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="badge-active">Enabled</span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button 
                      onClick={() => handleDelete(a.id)}
                      title="Delete Assessment" 
                      className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* CREATE ASSESSMENT MODAL */}
      {formModal && (
        <Modal
          isOpen={formModal}
          onClose={() => setFormModal(false)}
          title="Create New Assessment"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 mb-1">Assessment Title</label>
              <input 
                type="text" 
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-600"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Assessment Type</label>
                <select 
                  value={formData.assessment_type}
                  onChange={(e) => setFormData({ ...formData, assessment_type: e.target.value })}
                  className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none"
                >
                  <option value="Quiz">Quiz</option>
                  <option value="Assignment">Assignment</option>
                  <option value="Exam">Exam</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Target Course</label>
                <input 
                  type="text"
                  value={formData.course_name}
                  onChange={(e) => setFormData({ ...formData, course_name: e.target.value })}
                  className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Questions Count</label>
                <input 
                  type="number" 
                  value={formData.total_questions}
                  onChange={(e) => setFormData({ ...formData, total_questions: +e.target.value })}
                  className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Duration (Mins)</label>
                <input 
                  type="number" 
                  value={formData.duration_mins}
                  onChange={(e) => setFormData({ ...formData, duration_mins: +e.target.value })}
                  className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Due Date</label>
                <input 
                  type="date" 
                  value={formData.due_date}
                  onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
                  className="w-full border border-gray-300 rounded-xl px-3 py-2 text-xs outline-none"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 flex justify-end gap-2">
              <button 
                type="button" 
                onClick={() => setFormModal(false)}
                className="px-4 py-2 border border-gray-300 text-xs font-bold rounded-xl text-gray-700"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="px-4 py-2 bg-blue-600 text-xs font-bold rounded-xl text-white hover:bg-blue-700"
              >
                Create Assessment
              </button>
            </div>
          </form>
        </Modal>
      )}

    </div>
  );
}
