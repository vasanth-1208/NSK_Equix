import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  Search,
  Flame,
  X,
  AlertTriangle,
  ChevronRight,
  CheckCircle2
} from 'lucide-react';
import type { Student } from '../types';

interface StudentManagementProps {
  students: Student[];
}

export const StudentManagement: React.FC<StudentManagementProps> = ({ students }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  const filteredStudents = students.filter((s) => {
    return (
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.registerNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.email.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            <Users className="w-6 h-6 text-blue-600" /> Student Directory & Progress
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
            Monitor student completion %, average scores, current topics, learning streaks, and detailed module progress.
          </p>
        </div>
      </div>

      <div className="p-4 rounded-[12.5px] white-card flex flex-wrap items-center justify-between gap-4">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by student name, register number, email..."
            className="w-full bg-slate-50 text-slate-900 text-xs pl-10 pr-4 py-2 rounded-[12.5px] border border-slate-200 focus:outline-none focus:border-blue-600"
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-[12.5px] border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left text-xs text-slate-700">
          <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-wider border-b border-slate-200">
            <tr>
              <th className="p-4">Student Name</th>
              <th className="p-4">Register Number</th>
              <th className="p-4">Current Course</th>
              <th className="p-4">Current Topic</th>
              <th className="p-4">Completion %</th>
              <th className="p-4">Avg Score</th>
              <th className="p-4">Streak</th>
              <th className="p-4">Last Login</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredStudents.map((student) => (
              <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={student.avatarUrl}
                      alt={student.name}
                      className="w-9 h-9 rounded-full object-cover border-2 border-blue-600"
                    />
                    <div>
                      <p className="font-bold text-slate-900">{student.name}</p>
                      <p className="text-[11px] text-slate-400">{student.email}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4 font-mono font-bold text-blue-600">{student.registerNumber}</td>
                <td className="p-4 max-w-xs truncate font-medium text-slate-900">
                  {student.currentCourses[0] || 'Unenrolled'}
                </td>
                <td className="p-4 text-slate-600">{student.currentTopic}</td>
                <td className="p-4">
                  <div className="w-32 space-y-1">
                    <div className="flex justify-between text-[10px] font-bold">
                      <span className="text-slate-700">{student.completionPercentage}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-600 rounded-full"
                        style={{ width: `${student.completionPercentage}%` }}
                      ></div>
                    </div>
                  </div>
                </td>
                <td className="p-4 font-bold text-emerald-600">{student.averageScore}%</td>
                <td className="p-4">
                  <span className="inline-flex items-center gap-1 font-bold text-sky-600 bg-sky-50 px-2 py-0.5 rounded-[12.5px] border border-sky-200">
                    <Flame className="w-3.5 h-3.5" /> {student.learningStreakDays}d
                  </span>
                </td>
                <td className="p-4 text-slate-400 text-[11px]">
                  {new Date(student.lastLogin).toLocaleDateString()}
                </td>
                <td className="p-4 text-right">
                  <button
                    onClick={() => setSelectedStudent(student)}
                    className="px-3 py-1.5 rounded-[12.5px] bg-slate-100 hover:bg-blue-600 hover:text-white text-slate-700 text-xs font-semibold transition-colors flex items-center gap-1 ml-auto"
                  >
                    Student Profile <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AnimatePresence>
        {selectedStudent && (
          <div className="fixed inset-0 z-50 flex items-center justify-end bg-slate-900/50 backdrop-blur-sm">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-full max-w-xl h-full bg-white border-l border-slate-200 p-6 overflow-y-auto space-y-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center gap-3">
                  <img
                    src={selectedStudent.avatarUrl}
                    alt={selectedStudent.name}
                    className="w-14 h-14 rounded-full border-2 border-blue-600 object-cover shadow-sm"
                  />
                  <div>
                    <h2 className="text-xl font-extrabold text-slate-900">{selectedStudent.name}</h2>
                    <p className="text-xs text-slate-500 font-mono">
                      {selectedStudent.registerNumber} • Rank #{selectedStudent.rank}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedStudent(null)}
                  className="p-1.5 rounded-[12.5px] bg-slate-100 text-slate-500 hover:text-slate-900"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 bg-slate-50 rounded-[12.5px] border border-slate-200">
                  <span className="text-slate-400 text-[10px] font-bold uppercase block">Overall Completion</span>
                  <span className="text-lg font-black text-blue-600">{selectedStudent.completionPercentage}%</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-[12.5px] border border-slate-200">
                  <span className="text-slate-400 text-[10px] font-bold uppercase block">Average Score</span>
                  <span className="text-lg font-black text-emerald-600">{selectedStudent.averageScore}%</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-[12.5px] border border-slate-200">
                  <span className="text-slate-400 text-[10px] font-bold uppercase block">Quiz Accuracy</span>
                  <span className="text-lg font-black text-indigo-600">{selectedStudent.quizAccuracy}%</span>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Module & Topic Progress</h3>
                <div className="space-y-2">
                  {selectedStudent.moduleProgress.map((mp) => (
                    <div key={mp.moduleName} className="p-3.5 bg-slate-50 rounded-[12.5px] border border-slate-200 space-y-1.5">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-slate-900">{mp.moduleName}</span>
                        <span className="text-blue-600 font-bold">{mp.progress}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-blue-600 rounded-full"
                          style={{ width: `${mp.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Weak Topics</h3>
                  {selectedStudent.weakTopics.map((topic) => (
                    <span
                      key={topic}
                      className="px-3 py-1 rounded-[12.5px] bg-sky-50 text-sky-700 border border-sky-200 text-xs font-medium flex items-center gap-1.5"
                    >
                      <AlertTriangle className="w-3.5 h-3.5 text-sky-500" /> {topic}
                    </span>
                  ))}
                </div>
                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Strong Topics</h3>
                  {selectedStudent.strongTopics.map((topic) => (
                    <span
                      key={topic}
                      className="px-3 py-1 rounded-[12.5px] bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-medium flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> {topic}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};



