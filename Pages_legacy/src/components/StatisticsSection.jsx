import React from 'react';
import { Users, BookOpen, HelpCircle, GraduationCap, Award, Clock } from 'lucide-react';

const formatNumber = (value) => new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(value);

export default function StatisticsSection({ stats }) {
  const statItems = [
    {
      icon: Users,
      label: "Active Students",
      value: `${formatNumber(stats?.students ?? 125400)}+`,
      color: "text-brand-600",
      accent: "from-blue-500/10 to-sky-500/10",
    },
    {
      icon: BookOpen,
      label: "Interactive Courses",
      value: formatNumber(stats?.courses ?? 84),
      color: "text-blue-600",
      accent: "from-sky-500/10 to-cyan-500/10",
    },
    {
      icon: HelpCircle,
      label: "Questions Solved",
      value: `${formatNumber(stats?.questionsSolved ?? 1450000)}+`,
      color: "text-sky-600",
      accent: "from-cyan-500/10 to-blue-500/10",
    },
    {
      icon: GraduationCap,
      label: "Faculty Members",
      value: formatNumber(stats?.facultyMembers ?? 350),
      color: "text-indigo-600",
      accent: "from-indigo-500/10 to-blue-500/10",
    },
    {
      icon: Award,
      label: "Certificates Issued",
      value: `${formatNumber(stats?.certificatesIssued ?? 98200)}+`,
      color: "text-amber-500",
      accent: "from-amber-500/10 to-orange-500/10",
    },
    {
      icon: Clock,
      label: "Hours Learned",
      value: `${formatNumber(stats?.hoursLearned ?? 4500000)}+`,
      color: "text-emerald-500",
      accent: "from-emerald-500/10 to-teal-500/10",
    }
  ];

  return (
    <section className="py-16 sm:py-20 bg-white relative overflow-hidden">
      <div className="absolute inset-0 math-grid-pattern opacity-[0.14] pointer-events-none" />
      <div className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="rounded-[12.5px] border border-blue-100 bg-gradient-to-b from-slate-50/95 to-white p-4 sm:p-6 lg:p-8 shadow-[0_18px_60px_rgba(37,99,235,0.08)]">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 lg:gap-5 text-center">
            {statItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="group relative flex h-full flex-col items-center justify-center gap-2 overflow-hidden rounded-[12.5px] border border-blue-100 bg-white px-3 py-4 sm:px-4 sm:py-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_36px_rgba(37,99,235,0.10)]"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${item.accent} opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />
                  <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 ring-1 ring-blue-100">
                    <Icon className={`w-5 h-5 ${item.color}`} />
                  </div>
                  <p className="relative text-[22px] sm:text-[25px] font-black font-mono tracking-tight text-slate-900 leading-none break-keep">
                    {item.value}
                  </p>
                  <p className="relative text-[11px] sm:text-xs font-semibold text-slate-600 uppercase tracking-[0.18em] leading-tight">
                    {item.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
