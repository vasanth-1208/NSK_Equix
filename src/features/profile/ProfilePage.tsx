"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  BadgeCheck,
  BookOpen,
  CalendarDays,
  Camera,
  CircleCheck,
  Code2,
  FileClock,
  Globe,
  Languages,
  Link2,
  LogIn,
  Mail,
  Plus,
  School,
  ShieldCheck,
  Sparkles,
  Unlink,
  User,
  type LucideIcon,
} from "lucide-react";

type AccountItem = {
  name: string;
  connected: boolean;
  icon: LucideIcon;
};

const recentActivity = [
  { label: "Logged in", time: "Today • 8:42 AM" },
  { label: "Started a new course", time: "Yesterday • 4:15 PM" },
  { label: "Completed an assessment", time: "2 days ago • 6:05 PM" },
  { label: "Updated profile", time: "5 days ago • 11:20 AM" },
];

const connectedAccountsSeed: AccountItem[] = [
  { name: "Google", connected: true, icon: Globe },
  { name: "GitHub", connected: true, icon: Code2 },
  { name: "Microsoft", connected: false, icon: BookOpen },
  { name: "Apple", connected: false, icon: Sparkles },
];

function SectionTitle({ icon: Icon, title }: { icon: LucideIcon; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-[12.5px] bg-blue-50 text-brand-600 ring-1 ring-blue-100">
        <Icon className="h-5 w-5" />
      </div>
      <h2 className="text-base font-bold text-slate-900 sm:text-lg">{title}</h2>
    </div>
  );
}

function InfoField({ label, value, icon: Icon }: { label: string; value: string; icon?: LucideIcon }) {
  return (
    <div className="rounded-[12.5px] border border-blue-100 bg-slate-50 px-4 py-3 shadow-[0_1px_0_rgba(15,23,42,0.02)]">
      <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-slate-500">
        {Icon ? <Icon className="h-3.5 w-3.5 text-brand-600" /> : null}
        {label}
      </p>
      <p className="mt-1 text-sm font-semibold text-slate-900">{value}</p>
    </div>
  );
}

export function ProfilePage() {
  const [connectedAccounts, setConnectedAccounts] = useState(connectedAccountsSeed);

  const summaryItems = useMemo(
    () => [
      { label: "Account Type", value: "Student", icon: BadgeCheck },
      { label: "Email Verified", value: "Yes", icon: CircleCheck },
      { label: "Last Login", value: "Today • 8:42 AM", icon: FileClock },
      { label: "Account Status", value: "Active", icon: ShieldCheck },
    ],
    []
  );

  const toggleConnection = (name: string) => {
    setConnectedAccounts((items) => items.map((item) => (item.name === name ? { ...item, connected: !item.connected } : item)));
  };

  const quickLinks = [
    { label: "Personal Information", icon: User },
    { label: "Academic Information", icon: School },
    { label: "Account Summary", icon: ShieldCheck },
    { label: "Recent Activity", icon: Activity },
    { label: "Connected Accounts", icon: Link2 },
  ];

  return (
    <div className="space-y-6 pb-12">
      <section className="rounded-[12.5px] border border-blue-100 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-2">
            <h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">👤 Profile</h1>
            <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
              Keep your personal identity, academic details, account summary, recent activity, and connected accounts in one place.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:w-[430px]">
            {quickLinks.map(({ label, icon: Icon }) => (
              <a
                key={label}
                href={`#${label.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "")}`}
                className="flex items-center gap-2 rounded-[12.5px] border border-blue-100 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-brand-200 hover:bg-blue-50"
              >
                <Icon className="h-3.5 w-3.5 text-brand-600" />
                <span className="truncate">{label}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="space-y-5">
        <section id="personal-information" className="scroll-mt-6 rounded-[12.5px] border border-blue-100 bg-white p-5 shadow-sm sm:p-6">
          <SectionTitle icon={User} title="1. Personal Information" />
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <InfoField label="Profile Photo" value="Vasanth Avatar" icon={Camera} />
            <InfoField label="Full Name" value="Vasanth" icon={User} />
            <InfoField label="Username" value="@vasanth" icon={BadgeCheck} />
            <InfoField label="Email" value="vasanth@example.com" icon={Mail} />
            <InfoField label="Membership" value="Premium" icon={ShieldCheck} />
            <InfoField label="Join Date" value="July 31, 2026" icon={CalendarDays} />
          </div>
        </section>

        <section id="academic-information" className="scroll-mt-6 rounded-[12.5px] border border-blue-100 bg-white p-5 shadow-sm sm:p-6">
          <SectionTitle icon={School} title="2. Academic Information" />
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <InfoField label="Institution / School / College" value="EquiX Learning Academy" icon={School} />
            <InfoField label="Grade / Year" value="Grade 12 / Final Year" icon={BadgeCheck} />
            <InfoField label="Learning Interests" value="Algebra, Calculus, Geometry, Probability" icon={BookOpen} />
            <InfoField label="Preferred Language" value="English" icon={Languages} />
          </div>
        </section>

        <section id="account-summary" className="scroll-mt-6 rounded-[12.5px] border border-blue-100 bg-white p-5 shadow-sm sm:p-6">
          <SectionTitle icon={ShieldCheck} title="3. Account Summary" />
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {summaryItems.map((item) => (
              <InfoField key={item.label} label={item.label} value={item.value} icon={item.icon} />
            ))}
          </div>
        </section>

        <section id="recent-activity" className="scroll-mt-6 rounded-[12.5px] border border-blue-100 bg-white p-5 shadow-sm sm:p-6">
          <SectionTitle icon={Activity} title="4. Recent Activity" />
          <p className="mt-2 text-sm text-slate-600">This is a short activity history, not learning progress.</p>
          <div className="mt-5 space-y-3">
            {recentActivity.map((item, index) => (
              <div key={item.label} className="flex items-start gap-4 rounded-[12.5px] border border-blue-100 bg-slate-50 p-4">
                <div className="flex h-9 w-9 items-center justify-center rounded-[12.5px] bg-white text-brand-600 ring-1 ring-blue-100">
                  <LogIn className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-900">{item.label}</p>
                  <p className="text-xs text-slate-500">{item.time}</p>
                </div>
                <div className="text-xs font-bold text-slate-400">{index + 1}</div>
              </div>
            ))}
          </div>
        </section>

        <section id="connected-accounts" className="scroll-mt-6 rounded-[12.5px] border border-blue-100 bg-white p-5 shadow-sm sm:p-6">
          <SectionTitle icon={Link2} title="5. Connected Accounts" />
          <div className="mt-5 grid gap-3">
            {connectedAccounts.map((account) => {
              const Icon = account.icon;
              return (
                <div key={account.name} className="flex flex-col gap-3 rounded-[12.5px] border border-blue-100 bg-slate-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-[12.5px] bg-white text-brand-600 ring-1 ring-blue-100">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{account.name}</p>
                      <p className="text-xs text-slate-500">{account.connected ? "Connected" : "Not connected"}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleConnection(account.name)}
                    className={`inline-flex items-center justify-center gap-2 rounded-[12.5px] px-4 py-2 text-xs font-bold transition ${account.connected ? "border border-slate-200 bg-white text-slate-700 hover:bg-rose-50 hover:text-rose-600" : "border border-brand-200 bg-blue-50 text-brand-700 hover:bg-brand-600 hover:text-white"}`}
                  >
                    {account.connected ? <Unlink className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    {account.connected ? "Disconnect" : "Connect"}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
