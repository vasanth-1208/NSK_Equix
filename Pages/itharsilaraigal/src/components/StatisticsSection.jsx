import React from 'react';
import { Users, BookOpen, HelpCircle, GraduationCap, Award, Clock } from 'lucide-react';

export default function StatisticsSection({ stats }) {
  const statItems = [
    {
      icon: Users,
      label: "Active Students",
      value: (stats?.students || 125400).toLocaleString() + "+",
      color: "text-brand-600"
    },
    {
      icon: BookOpen,
      label: "Interactive Courses",
      value: (stats?.courses || 84).toLocaleString(),
      color: "text-blue-600"
    },
    {
      icon: HelpCircle,
      label: "Questions Solved",
      value: (stats?.questionsSolved || 1450000).toLocaleString() + "+",
      color: "text-sky-600"
    },
    {
      icon: GraduationCap,
      label: "Faculty Members",
      value: (stats?.facultyMembers || 350).toLocaleString(),
      color: "text-indigo-600"
    },
    {
      icon: Award,
      label: "Certificates Issued",
      value: (stats?.certificatesIssued || 98200).toLocaleString() + "+",
      color: "text-amber-500"
    },
    {
      icon: Clock,
      label: "Hours Learned",
      value: (stats?.hoursLearned || 4500000).toLocaleString() + "+",
      color: "text-emerald-500"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-r from-blue-900 via-brand-900 to-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-center">
          {statItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="space-y-3 bg-white/5 p-6 rounded-3xl border border-white/10 backdrop-blur-md hover:bg-white/10 transition-all">
                <div className="w-12 h-12 mx-auto rounded-2xl bg-white/10 flex items-center justify-center">
                  <Icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <p className="text-2xl sm:text-3xl font-black font-mono tracking-tight text-white">
                  {item.value}
                </p>
                <p className="text-xs font-semibold text-blue-200 uppercase tracking-wider">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
