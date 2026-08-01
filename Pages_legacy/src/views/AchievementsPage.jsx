import React, { useState } from 'react';
import { 
  Award, 
  Flame, 
  Zap, 
  Trophy, 
  CheckCircle, 
  BookOpen, 
  Clock, 
  Star, 
  Calendar, 
  BarChart2, 
  Target, 
  ShieldCheck, 
  Download, 
  Eye, 
  Sparkles,
  TrendingUp,
  Globe,
  School,
  UserCheck,
  CheckCircle2,
  Lock,
  ChevronRight
} from 'lucide-react';
import CertificateModal from '../components/CertificateModal';

export default function AchievementsPage({ achievementsData }) {
  const [activeCert, setActiveCert] = useState(null);
  const [selectedBadgeFilter, setSelectedBadgeFilter] = useState('All');

  const profile = achievementsData?.profile || {
    name: "Vasanth",
    studentId: "EQX-88204-AM",
    grade: "Grade 12 Advanced Math / BS Math Track",
    rank: 4,
    streakDays: 42,
    xp: 14850,
    level: 14,
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=500&q=80",
    coursesEnrolled: 8,
    coursesCompleted: 6
  };

  const stats = achievementsData?.stats || {
    coursesCompleted: 6,
    lessonsCompleted: 184,
    exercisesSolved: 1240,
    assignmentsSubmitted: 48,
    certificatesEarned: 6,
    perfectScores: 34,
    learningHours: 196,
    currentStreak: 42,
    longestStreak: 68,
    leaderboardRank: 4
  };

  const timeline = achievementsData?.timeline || [];
  const certificates = achievementsData?.certificates || [];
  const badges = achievementsData?.badges || [];
  const leaderboard = achievementsData?.leaderboard || [];
  const analytics = achievementsData?.analytics || { weeklyHours: [], topicStrengths: [] };
  const goals = achievementsData?.goals || [];

  const statCards = [
    { label: "Courses Completed", value: stats.coursesCompleted, icon: BookOpen, color: "text-brand-600", bg: "bg-blue-50" },
    { label: "Lessons Completed", value: stats.lessonsCompleted, icon: CheckCircle, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Exercises Solved", value: stats.exercisesSolved, icon: Zap, color: "text-amber-600", bg: "bg-amber-50" },
    { label: "Assignments Submitted", value: stats.assignmentsSubmitted, icon: ShieldCheck, color: "text-indigo-600", bg: "bg-indigo-50" },
    { label: "Certificates Earned", value: stats.certificatesEarned, icon: Award, color: "text-purple-600", bg: "bg-purple-50" },
    { label: "Perfect Scores", value: stats.perfectScores, icon: Star, color: "text-yellow-600", bg: "bg-yellow-50" },
    { label: "Learning Hours", value: `${stats.learningHours}h`, icon: Clock, color: "text-sky-600", bg: "bg-sky-50" },
    { label: "Current Streak", value: `${stats.currentStreak} Days`, icon: Flame, color: "text-orange-600", bg: "bg-orange-50" },
    { label: "Longest Streak", value: `${stats.longestStreak} Days`, icon: TrendingUp, color: "text-rose-600", bg: "bg-rose-50" },
    { label: "Leaderboard Rank", value: `#${stats.leaderboardRank}`, icon: Trophy, color: "text-amber-500", bg: "bg-amber-50" }
  ];

  const filteredBadges = selectedBadgeFilter === 'All'
    ? badges
    : badges.filter(b => b.category === selectedBadgeFilter);

  return (
    <div className="w-full min-h-screen bg-slate-50 pb-24">
      
      {/* 1. HEADER */}
      <section className="bg-white border-b border-blue-100 pt-12 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center space-x-2 bg-blue-50 text-brand-700 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border border-blue-200">
              <Award className="w-4 h-4 text-brand-600" />
              <span>EquiX Achievements</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
              Achievements
            </h1>
            <p className="text-slate-600 text-base sm:text-lg">
              Track your learning milestones, earned certificates, badges, and academic progress.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-12">

        {/* 2. PROFILE SUMMARY */}
        <div className="glass-card rounded-[12.5px] p-6 sm:p-8 shadow-xl border border-blue-100 bg-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-4 flex items-center space-x-5">
            <div className="relative">
              <div className="flex w-24 h-24 sm:w-28 sm:h-28 items-center justify-center rounded-[12.5px] bg-blue-50 text-4xl font-black text-brand-700 ring-4 ring-brand-100 shadow-md">
                V
              </div>
              <span className="absolute -bottom-2 -right-2 bg-brand-600 text-white p-1.5 rounded-[12.5px] text-xs font-bold flex items-center shadow">
                Lvl {profile.level}
              </span>
            </div>

            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <h2 className="text-2xl font-black text-slate-900">{profile.name}</h2>
                <CheckCircle2 className="w-5 h-5 text-brand-600" />
              </div>
              <p className="text-xs font-semibold text-slate-500">{profile.grade}</p>
              <p className="text-[11px] font-mono text-slate-400">ID: {profile.studentId}</p>
              
              <div className="pt-2 flex items-center space-x-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-brand-700">
                  Global Rank #{profile.rank}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
            
            <div className="bg-blue-50/80 p-4 rounded-[12.5px] border border-blue-100 text-center space-y-1">
              <div className="flex items-center justify-center space-x-1 text-brand-600 font-bold">
                <Flame className="w-4 h-4" />
                <span className="text-xl font-black font-mono">{profile.streakDays}</span>
              </div>
              <p className="text-[11px] font-bold text-slate-500 uppercase">Learning Streak</p>
            </div>

            <div className="bg-blue-50/80 p-4 rounded-[12.5px] border border-blue-100 text-center space-y-1">
              <div className="flex items-center justify-center space-x-1 text-brand-600 font-bold">
                <Zap className="w-4 h-4" />
                <span className="text-xl font-black font-mono">{profile.xp.toLocaleString()}</span>
              </div>
              <p className="text-[11px] font-bold text-slate-500 uppercase">Total XP</p>
            </div>

            <div className="bg-blue-50/80 p-4 rounded-[12.5px] border border-blue-100 text-center space-y-1">
              <span className="text-xl font-black font-mono text-slate-900">{profile.coursesEnrolled}</span>
              <p className="text-[11px] font-bold text-slate-500 uppercase">Courses Enrolled</p>
            </div>

            <div className="bg-blue-50/80 p-4 rounded-[12.5px] border border-blue-100 text-center space-y-1">
              <span className="text-xl font-black font-mono text-emerald-600">{profile.coursesCompleted}</span>
              <p className="text-[11px] font-bold text-slate-500 uppercase">Completed</p>
            </div>

          </div>

        </div>

        {/* 3. ACHIEVEMENT STATS (10 CARDS GRID) */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-slate-900">Achievement Metrics</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {statCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div key={idx} className="glass-card rounded-[12.5px] p-4 bg-white border border-blue-100 hover:shadow-md transition-shadow space-y-2">
                  <div className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${card.color}`} />
                  </div>
                  <div>
                    <p className="text-2xl font-black text-slate-900 font-mono tracking-tight">{card.value}</p>
                    <p className="text-[11px] font-semibold text-slate-500">{card.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 4. COURSE COMPLETION TIMELINE & CERTIFICATES */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Timeline Column */}
          <div className="lg:col-span-6 space-y-4">
            <h3 className="text-xl font-bold text-slate-900">Course Completion Timeline</h3>
            
            <div className="glass-card rounded-[12.5px] p-6 bg-white border border-blue-100 space-y-6">
              {timeline.map((item, idx) => (
                <div key={item.id} className="relative pl-6 pb-6 border-l-2 border-brand-200 last:border-l-0 last:pb-0">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-brand-600 ring-4 ring-blue-100 flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-slate-400">{item.date}</span>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                        Score: {item.score}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-slate-900">{item.courseName}</h4>
                    
                    <div className="flex items-center justify-between pt-1 text-xs">
                      <span className="text-brand-600 font-semibold">+{item.xpEarned} XP</span>
                      <span className="font-mono text-slate-400">{item.certificateId}</span>
                    </div>
                  </div>

                </div>
              ))}
            </div>
          </div>

          {/* Certificates Column */}
          <div className="lg:col-span-6 space-y-4">
            <h3 className="text-xl font-bold text-slate-900">Earned Certificates</h3>

            <div className="space-y-4">
              {certificates.map((cert) => (
                <div
                  key={cert.id}
                  className="glass-card rounded-[12.5px] p-5 bg-white border border-blue-100 flex items-center justify-between hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-14 h-14 rounded-[12.5px] bg-blue-50 border border-blue-200 flex items-center justify-center text-brand-600">
                      <Award className="w-7 h-7" />
                    </div>

                    <div>
                      <h4 className="text-base font-bold text-slate-900">{cert.title}</h4>
                      <p className="text-xs text-slate-500">Issued: {cert.date} • Score: {cert.score}</p>
                      <p className="text-[10px] font-mono text-slate-400">Instructor: {cert.instructor}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => setActiveCert(cert)}
                    className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-xs font-bold shadow-xs flex items-center space-x-1.5"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Preview</span>
                  </button>

                </div>
              ))}
            </div>

          </div>

        </div>

        {/* 5. BADGES */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-slate-900">Earned Badges</h3>

            <div className="flex space-x-2">
              {['All', 'Mastery', 'Consistency', 'Excellence', 'Ranking'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedBadgeFilter(cat)}
                  className={`px-3 py-1 rounded-xl text-xs font-bold ${
                    selectedBadgeFilter === cat
                      ? 'bg-brand-600 text-white'
                      : 'bg-white text-slate-600 border border-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {filteredBadges.map((badge) => (
              <div
                key={badge.id}
                className={`glass-card rounded-[12.5px] p-5 border transition-all ${
                  badge.status === 'locked'
                    ? 'bg-slate-100/60 border-slate-200 opacity-60'
                    : 'bg-white border-blue-100 hover:shadow-md'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-12 h-12 rounded-[12.5px] flex items-center justify-center font-bold ${
                    badge.rarity === 'Legendary' ? 'bg-amber-100 text-amber-700 border border-amber-300' :
                    badge.rarity === 'Epic' ? 'bg-purple-100 text-purple-700 border border-purple-300' :
                    'bg-blue-100 text-brand-700 border border-blue-300'
                  }`}>
                    <Award className="w-6 h-6" />
                  </div>

                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                    {badge.rarity}
                  </span>
                </div>

                <h4 className="text-sm font-bold text-slate-900">{badge.title}</h4>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">{badge.desc}</p>

                <div className="pt-3 mt-3 border-t border-slate-100 text-[10px] font-semibold text-slate-400">
                  {badge.status === 'locked' ? (
                    <span className="flex items-center text-slate-400"><Lock className="w-3 h-3 mr-1" /> Locked</span>
                  ) : (
                    <span>Earned: {badge.dateEarned}</span>
                  )}
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* 6. LEADERBOARD SUMMARY & ANALYTICS */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Leaderboard */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-xl font-bold text-slate-900">Leaderboard Rankings</h3>

            <div className="glass-card rounded-[12.5px] p-6 bg-white border border-blue-100 space-y-4">
              <div className="grid grid-cols-4 gap-2 text-center text-xs bg-blue-50 p-3 rounded-[12.5px] border border-blue-100 font-bold">
                <div>Class #1</div>
                <div>School #1</div>
                <div className="text-brand-600">Global #4</div>
                <div>Top 0.1%</div>
              </div>

              <div className="space-y-3">
                {leaderboard.map((student) => (
                  <div
                    key={student.rank}
                    className={`flex items-center justify-between p-3 rounded-[12.5px] border transition-all ${
                      student.isUser ? 'bg-blue-50 border-brand-300 shadow-sm' : 'bg-slate-50 border-slate-100'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className={`w-6 text-center font-bold text-sm ${
                        student.rank === 1 ? 'text-amber-500' :
                        student.rank === 2 ? 'text-slate-400' :
                        student.rank === 3 ? 'text-amber-700' : 'text-slate-600'
                      }`}>
                        #{student.rank}
                      </span>
                      <img src={student.avatar} alt={student.name} className="w-9 h-9 rounded-full object-cover" />
                      <div>
                        <p className={`text-xs font-bold ${student.isUser ? 'text-brand-700' : 'text-slate-900'}`}>{student.name}</p>
                        <p className="text-[10px] text-slate-400">{student.country}</p>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="text-xs font-bold font-mono text-slate-900">{student.xp.toLocaleString()} XP</p>
                      <p className="text-[10px] text-amber-600 font-semibold">{student.streak}d Streak</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Learning Analytics */}
          <div className="lg:col-span-7 space-y-4">
            <h3 className="text-xl font-bold text-slate-900">Learning Analytics</h3>

            <div className="glass-card rounded-[12.5px] p-6 bg-white border border-blue-100 space-y-6">
              
              {/* Weekly study time bar chart representation */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-700">Weekly Study Velocity (Hours)</span>
                  <span className="font-mono text-brand-600 font-bold">Total: 28.4 Hours</span>
                </div>

                <div className="grid grid-cols-7 gap-2 items-end h-36 pt-4 border-b border-slate-100">
                  {analytics.weeklyHours?.map((d, i) => (
                    <div key={i} className="flex flex-col items-center space-y-2 h-full justify-end">
                      <div
                        className="w-full bg-brand-600 rounded-t-lg transition-all"
                        style={{ height: `${(d.hours / 6) * 100}%` }}
                      />
                      <span className="text-[10px] font-bold text-slate-500">{d.day}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Topic Strengths Breakdown */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold text-slate-700">Topic Mastery Breakdown</h4>
                <div className="space-y-2.5">
                  {analytics.topicStrengths?.map((topic, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-slate-700">{topic.topic}</span>
                        <span className="text-brand-600 font-bold">{topic.score}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-brand-600 to-sky-500 rounded-full"
                          style={{ width: `${topic.score}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* 7. UPCOMING GOALS */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-slate-900">Upcoming Learning Goals</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {goals.map((goal) => (
              <div key={goal.id} className="glass-card rounded-[12.5px] p-5 bg-white border border-blue-100 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">Deadline: {goal.deadline}</span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-brand-700">
                    {goal.target}
                  </span>
                </div>

                <h4 className="text-base font-bold text-slate-900">{goal.title}</h4>

                <div className="space-y-1">
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-brand-600 rounded-full"
                      style={{ width: `${goal.progress}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-right font-bold text-brand-600">{goal.progress}% Completed</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Certificate Modal */}
      {activeCert && (
        <CertificateModal
          certificate={activeCert}
          studentName={profile.name}
          onClose={() => setActiveCert(null)}
        />
      )}

    </div>
  );
}
