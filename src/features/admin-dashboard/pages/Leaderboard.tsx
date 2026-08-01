import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Crown, Medal, Flame } from 'lucide-react';
import type { LeaderboardEntry } from '../types';

interface LeaderboardProps {
  entries: LeaderboardEntry[];
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ entries }) => {
  const [activeTab, setActiveTab] = useState<'Students' | 'Courses' | 'Classes'>('Students');

  const top3 = entries.slice(0, 3);

  const topCourses = [
    { rank: 1, name: 'Linear Algebra & Vector Spaces', avgScore: 94.2, completion: 91.5 },
    { rank: 2, name: 'Differential Calculus', avgScore: 89.8, completion: 86.4 }
  ];

  const topClasses = [
    { rank: 1, className: 'Honors Math Section A', avgXP: 4530, accuracy: 96.4 },
    { rank: 2, className: 'Advanced STEM Section B', avgXP: 4120, accuracy: 91.8 }
  ];

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2.5">
            <Trophy className="w-6 h-6 text-blue-500" /> Ranking Board
          </h1>
          <p className="text-slate-500 text-xs sm:text-sm mt-0.5">
            Leaderboard rankings calculated dynamically based on XP, Average Score, Completion %, Exercises Completed, Accuracy %, and Streaks.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-[12.5px] border border-slate-200">
          {(['Students', 'Courses', 'Classes'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-[12.5px] text-xs font-bold transition-all ${
                activeTab === tab
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'Students' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end pt-4">
            {top3[1] && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 rounded-[12.5px] white-card text-center space-y-3 relative border-slate-200"
              >
                <div className="w-9 h-9 rounded-full bg-slate-100 text-slate-700 font-extrabold text-xs flex items-center justify-center mx-auto border border-slate-200">
                  #2
                </div>
                <div className="relative w-20 h-20 mx-auto">
                  <img src={top3[1].avatarUrl} alt={top3[1].studentName} className="w-full h-full rounded-full object-cover border-4 border-slate-200 shadow-md" />
                  <Medal className="w-7 h-7 text-slate-400 absolute -bottom-1 -right-1" />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">{top3[1].studentName}</h3>
                  <p className="text-xs text-slate-500 font-mono">{top3[1].registerNumber}</p>
                </div>
                <div className="p-2.5 rounded-[12.5px] bg-slate-50 border border-slate-200 flex justify-around text-xs font-semibold">
                  <div>
                    <span className="text-slate-400 block text-[10px]">XP</span>
                    <span className="font-extrabold text-blue-600">{top3[1].xp}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Accuracy</span>
                    <span className="font-extrabold text-emerald-600">{top3[1].accuracy}%</span>
                  </div>
                </div>
              </motion.div>
            )}

            {top3[0] && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-8 rounded-[12.5px] white-card text-center space-y-4 relative border-2 border-blue-300 shadow-md scale-105 bg-gradient-to-b from-blue-50/60 to-white"
              >
                <div className="w-11 h-11 rounded-full bg-blue-100 text-blue-700 font-black text-sm flex items-center justify-center mx-auto border border-blue-200">
                  #1
                </div>
                <div className="relative w-24 h-24 mx-auto">
                  <img src={top3[0].avatarUrl} alt={top3[0].studentName} className="w-full h-full rounded-full object-cover border-4 border-blue-400 shadow-md" />
                  <Crown className="w-9 h-9 text-blue-500 absolute -top-4 left-1/2 -translate-x-1/2" />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-lg">{top3[0].studentName}</h3>
                  <p className="text-xs text-blue-700 font-semibold">Champion • {top3[0].registerNumber}</p>
                </div>
                <div className="p-3 rounded-[12.5px] bg-blue-50/80 border border-blue-200 flex justify-around text-xs">
                  <div>
                    <span className="text-slate-400 block text-[10px]">XP</span>
                    <span className="font-black text-blue-600 text-sm">{top3[0].xp}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Accuracy</span>
                    <span className="font-black text-emerald-600 text-sm">{top3[0].accuracy}%</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Streak</span>
                    <span className="font-black text-sky-600 text-sm">{top3[0].streakDays}d</span>
                  </div>
                </div>
              </motion.div>
            )}

            {top3[2] && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 rounded-[12.5px] white-card text-center space-y-3 relative border-slate-200"
              >
                <div className="w-9 h-9 rounded-full bg-sky-50 text-sky-700 font-extrabold text-xs flex items-center justify-center mx-auto border border-sky-200">
                  #3
                </div>
                <div className="relative w-20 h-20 mx-auto">
                  <img src={top3[2].avatarUrl} alt={top3[2].studentName} className="w-full h-full rounded-full object-cover border-4 border-sky-600 shadow-md" />
                  <Medal className="w-7 h-7 text-sky-600 absolute -bottom-1 -right-1" />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-900 text-base">{top3[2].studentName}</h3>
                  <p className="text-xs text-slate-500 font-mono">{top3[2].registerNumber}</p>
                </div>
                <div className="p-2.5 rounded-[12.5px] bg-slate-50 border border-slate-200 flex justify-around text-xs font-semibold">
                  <div>
                    <span className="text-slate-400 block text-[10px]">XP</span>
                    <span className="font-extrabold text-blue-600">{top3[2].xp}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[10px]">Accuracy</span>
                    <span className="font-extrabold text-emerald-600">{top3[2].accuracy}%</span>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          <div className="overflow-x-auto rounded-[12.5px] border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left text-xs text-slate-700">
              <thead className="bg-slate-50 text-slate-500 uppercase text-[10px] tracking-wider border-b border-slate-200">
                <tr>
                  <th className="p-4">Rank</th>
                  <th className="p-4">Student</th>
                  <th className="p-4">Register Number</th>
                  <th className="p-4">XP Points</th>
                  <th className="p-4">Avg Score</th>
                  <th className="p-4">Completion %</th>
                  <th className="p-4">Exercises</th>
                  <th className="p-4">Accuracy %</th>
                  <th className="p-4">Streak</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {entries.map((student) => (
                  <tr key={student.rank} className="hover:bg-slate-50">
                    <td className="p-4 font-mono font-extrabold text-slate-500">#{student.rank}</td>
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img src={student.avatarUrl} alt={student.studentName} className="w-8 h-8 rounded-full object-cover border border-blue-600" />
                        <span className="font-bold text-slate-900">{student.studentName}</span>
                      </div>
                    </td>
                    <td className="p-4 font-mono font-semibold text-blue-600">{student.registerNumber}</td>
                    <td className="p-4 font-extrabold text-blue-600">{student.xp} XP</td>
                    <td className="p-4 font-bold text-emerald-600">{student.averageScore}%</td>
                    <td className="p-4 font-semibold">{student.completionPercentage}%</td>
                    <td className="p-4 font-bold text-slate-900">{student.exercisesCompleted}</td>
                    <td className="p-4 font-bold text-emerald-600">{student.accuracy}%</td>
                    <td className="p-4 font-bold text-sky-600">
                      <span className="inline-flex items-center gap-1">
                        <Flame className="w-3.5 h-3.5" /> {student.streakDays}d
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {activeTab === 'Courses' && (
        <div className="space-y-3">
          {topCourses.map((c) => (
            <div key={c.name} className="p-4 rounded-[12.5px] white-card flex justify-between items-center text-xs">
              <div className="flex items-center gap-3">
                <span className="font-mono font-bold text-blue-600">#{c.rank}</span>
                <span className="font-bold text-slate-900 text-sm">{c.name}</span>
              </div>
              <div className="flex gap-4">
                <span>Avg Score: <strong>{c.avgScore}%</strong></span>
                <span>Completion: <strong>{c.completion}%</strong></span>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'Classes' && (
        <div className="space-y-3">
          {topClasses.map((cls) => (
            <div key={cls.className} className="p-4 rounded-[12.5px] white-card flex justify-between items-center text-xs">
              <div className="flex items-center gap-3">
                <span className="font-mono font-bold text-blue-600">#{cls.rank}</span>
                <span className="font-bold text-slate-900 text-sm">{cls.className}</span>
              </div>
              <div className="flex gap-4">
                <span>Avg XP: <strong>{cls.avgXP} XP</strong></span>
                <span>Accuracy: <strong>{cls.accuracy}%</strong></span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};



