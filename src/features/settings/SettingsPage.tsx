"use client";

import { useMemo, useState, type ReactNode } from "react";
import {
  BadgeInfo,
  Bell,
  Bot,
  Camera,
  ChevronRight,
  FileDown,
  GraduationCap,
  Info,
  LifeBuoy,
  Lock,
  Mail,
  MessageCircleWarning,
  Palette,
  Settings,
  Shield,
  User,
  type LucideIcon,
} from "lucide-react";

const sectionIds = [
  { id: "account", label: "Account", icon: User },
  { id: "learning", label: "Learning", icon: GraduationCap },
  { id: "appearance", label: "Appearance", icon: Palette },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "ai", label: "AI Tutor", icon: Bot },
  { id: "privacy", label: "Privacy", icon: Shield },
  { id: "about", label: "About", icon: Info },
] as const;

function ToggleRow({ label, description, enabled, onChange }: { label: string; description: string; enabled: boolean; onChange: (value: boolean) => void; }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!enabled)}
      className="flex w-full items-start justify-between gap-4 rounded-[12.5px] border border-blue-100 bg-white p-4 text-left shadow-sm"
    >
      <div className="space-y-1 pr-4">
        <p className="text-sm font-semibold text-slate-900">{label}</p>
        <p className="text-xs leading-relaxed text-slate-500">{description}</p>
      </div>
      <span className={`mt-0.5 inline-flex h-6 w-11 items-center rounded-full p-0.5 transition ${enabled ? "bg-brand-600" : "bg-slate-300"}`} aria-hidden="true">
        <span className={`h-5 w-5 rounded-full bg-white shadow-sm transition ${enabled ? "translate-x-5" : "translate-x-0"}`} />
      </span>
    </button>
  );
}

function SectionCard({ id, icon: Icon, title, children }: { id: string; icon: LucideIcon; title: string; children: ReactNode; }) {
  return (
    <section id={id} className="scroll-mt-6 rounded-[12.5px] border border-blue-100 bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-5 flex items-center gap-2.5">
        <div className="flex h-10 w-10 items-center justify-center rounded-[12.5px] bg-blue-50 text-brand-600 ring-1 ring-blue-100">
          <Icon className="h-5 w-5" />
        </div>
        <h2 className="text-base font-bold text-slate-900 sm:text-lg">{title}</h2>
      </div>
      {children}
    </section>
  );
}

export function SettingsPage() {
  const [dailyGoal, setDailyGoal] = useState(45);
  const [difficulty, setDifficulty] = useState("Adaptive");
  const [theme, setTheme] = useState("Light");
  const [accentColor, setAccentColor] = useState("Blue");
  const [fontSize, setFontSize] = useState("Medium");
  const [reduceAnimations, setReduceAnimations] = useState(false);
  const [dailyReminder, setDailyReminder] = useState(true);
  const [streakReminder, setStreakReminder] = useState(true);
  const [achievementNotifications, setAchievementNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(false);
  const [enableAiTutor, setEnableAiTutor] = useState(true);
  const [voiceResponses, setVoiceResponses] = useState(false);
  const [hintLevel, setHintLevel] = useState("Balanced");
  const [twoFactor, setTwoFactor] = useState(true);
  const [publicProfile, setPublicProfile] = useState(false);

  const accentPreview = useMemo(() => {
    switch (accentColor) {
      case "Sky": return "bg-sky-500";
      case "Indigo": return "bg-indigo-500";
      case "Emerald": return "bg-emerald-500";
      case "Rose": return "bg-rose-500";
      default: return "bg-blue-600";
    }
  }, [accentColor]);

  return (
    <div className="space-y-6 pb-12">
      <section className="rounded-[12.5px] border border-blue-100 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-3">


            <div className="space-y-2">
              <h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">⚙️ EquiX Settings</h1>
              <p className="max-w-3xl text-sm leading-relaxed text-slate-600">
                Manage your account, learning preferences, appearance, notifications, AI tutor behavior, and privacy from one compact panel.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:w-[620px]">
            {sectionIds.map((item) => {
              const Icon = item.icon;
              return (
                <a key={item.id} href={`#${item.id}`} className="flex items-center gap-2 rounded-[12.5px] border border-blue-100 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:border-brand-200 hover:bg-blue-50">
                  <Icon className="h-3.5 w-3.5 text-brand-600" />
                  <span className="truncate">{item.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <div className="space-y-5">
        <SectionCard id="account" icon={User} title="1. 👤 Account">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 rounded-[12.5px] border border-blue-100 bg-slate-50 p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500"><Camera className="h-4 w-4 text-brand-600" /> Profile Photo</div>
              <input type="text" placeholder="Photo URL" className="w-full rounded-[12.5px] border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-500" />
            </label>
            <label className="space-y-2 rounded-[12.5px] border border-blue-100 bg-slate-50 p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Name</div>
              <input type="text" defaultValue="Vasanth" className="w-full rounded-[12.5px] border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-500" />
            </label>
            <label className="space-y-2 rounded-[12.5px] border border-blue-100 bg-slate-50 p-4 sm:col-span-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500"><Mail className="h-4 w-4 text-brand-600" /> Email</div>
              <input type="email" defaultValue="vasanth@example.com" className="w-full rounded-[12.5px] border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-500" />
            </label>
            <label className="space-y-2 rounded-[12.5px] border border-blue-100 bg-slate-50 p-4 sm:col-span-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500"><Lock className="h-4 w-4 text-brand-600" /> Change Password</div>
              <input type="password" placeholder="Current password" className="w-full rounded-[12.5px] border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none focus:border-brand-500" />
            </label>
          </div>
        </SectionCard>

        <SectionCard id="learning" icon={GraduationCap} title="2. 🎓 Learning Preferences">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Daily Learning Goal</div>
              <input type="range" min={10} max={120} step={5} value={dailyGoal} onChange={(e) => setDailyGoal(Number(e.target.value))} className="w-full accent-blue-600" />
              <p className="text-xs text-slate-600">{dailyGoal} minutes per day</p>
            </label>
            <label className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Difficulty</div>
              <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className="w-full rounded-[12.5px] border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-brand-500">
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
                <option>Adaptive</option>
              </select>
            </label>
          </div>
          <div className="mt-4 grid gap-3">
            <ToggleRow label="Auto Resume Last Lesson" description="Return to the lesson you were last working on when you reopen EquiX." enabled={true} onChange={() => {}} />
            <ToggleRow label="AI Recommended Learning" description="Use activity signals to suggest the next best lesson or course." enabled={true} onChange={() => {}} />
          </div>
        </SectionCard>

        <SectionCard id="appearance" icon={Palette} title="3. 🎨 Appearance">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Theme</div>
              <select value={theme} onChange={(e) => setTheme(e.target.value)} className="w-full rounded-[12.5px] border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-brand-500">
                <option>Light</option>
                <option>Dark</option>
                <option>System</option>
              </select>
            </label>
            <label className="space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Font Size</div>
              <select value={fontSize} onChange={(e) => setFontSize(e.target.value)} className="w-full rounded-[12.5px] border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-brand-500">
                <option>Small</option>
                <option>Medium</option>
                <option>Large</option>
              </select>
            </label>
            <label className="space-y-2 sm:col-span-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Accent Color</div>
              <div className="flex flex-wrap gap-2">
                {['Blue', 'Sky', 'Indigo', 'Emerald', 'Rose'].map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setAccentColor(color)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${accentColor === color ? 'border-brand-500 bg-blue-50 text-brand-700' : 'border-slate-200 bg-white text-slate-600'}`}
                  >
                    <span className={`mr-2 inline-block h-2.5 w-2.5 rounded-full ${color === 'Blue' ? 'bg-blue-600' : color === 'Sky' ? 'bg-sky-500' : color === 'Indigo' ? 'bg-indigo-500' : color === 'Emerald' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                    {color}
                  </button>
                ))}
              </div>
            </label>
          </div>
          <div className="mt-4 space-y-3">
            <ToggleRow label="Reduce Animations" description="Minimize motion effects for a calmer browsing experience." enabled={reduceAnimations} onChange={setReduceAnimations} />
            <div className="rounded-[12.5px] border border-blue-100 bg-gradient-to-r from-white to-blue-50 p-4 text-xs text-slate-600">
              Accent preview: <span className={`ml-2 inline-block h-3 w-3 rounded-full ${accentPreview}`} />
            </div>
          </div>
        </SectionCard>

        <SectionCard id="notifications" icon={Bell} title="4. 🔔 Notifications">
          <div className="grid gap-3">
            <ToggleRow label="Daily Reminder" description="Send a gentle nudge to keep your streak moving." enabled={dailyReminder} onChange={setDailyReminder} />
            <ToggleRow label="Streak Reminder" description="Alert you before your streak is about to reset." enabled={streakReminder} onChange={setStreakReminder} />
            <ToggleRow label="Achievement Notifications" description="Celebrate badges, completions, and milestone unlocks." enabled={achievementNotifications} onChange={setAchievementNotifications} />
            <ToggleRow label="Email Notifications" description="Send important updates to your inbox too." enabled={emailNotifications} onChange={setEmailNotifications} />
          </div>
        </SectionCard>

        <SectionCard id="ai" icon={Bot} title="5. 🤖 AI Tutor">
          <div className="grid gap-3">
            <ToggleRow label="Enable AI Tutor" description="Turn the AI tutor on or off across learning experiences." enabled={enableAiTutor} onChange={setEnableAiTutor} />
            <label className="space-y-2 rounded-[12.5px] border border-blue-100 bg-slate-50 p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">AI Explanation Style</div>
              <select className="w-full rounded-[12.5px] border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-brand-500">
                <option>Concise</option>
                <option>Balanced</option>
                <option>Detailed</option>
              </select>
            </label>
            <ToggleRow label="Voice Responses" description="Let EquiX read explanations aloud when available." enabled={voiceResponses} onChange={setVoiceResponses} />
            <label className="space-y-2 rounded-[12.5px] border border-blue-100 bg-slate-50 p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">Hint Level</div>
              <select value={hintLevel} onChange={(e) => setHintLevel(e.target.value)} className="w-full rounded-[12.5px] border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 outline-none focus:border-brand-500">
                <option>Low</option>
                <option>Balanced</option>
                <option>High</option>
              </select>
            </label>
          </div>
        </SectionCard>

        <SectionCard id="privacy" icon={Shield} title="6. 🔒 Privacy & Security">
          <div className="grid gap-3">
            <ToggleRow label="Two-Factor Authentication" description="Add an extra login verification step for account security." enabled={twoFactor} onChange={setTwoFactor} />
            <div className="grid gap-3 sm:grid-cols-2">
              <button type="button" className="rounded-[12.5px] border border-blue-100 bg-white p-4 text-left text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-blue-50">
                <FileDown className="mb-2 h-5 w-5 text-brand-600" />
                Download My Data
              </button>
              <ToggleRow label="Public Profile" description="Let other learners see your profile publicly." enabled={publicProfile} onChange={setPublicProfile} />
            </div>
            <button type="button" className="rounded-[12.5px] border border-blue-100 bg-white p-4 text-left text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-blue-50">
              <BadgeInfo className="mb-2 h-5 w-5 text-brand-600" />
              Active Devices
            </button>
          </div>
        </SectionCard>

        <SectionCard id="about" icon={Info} title="7. ℹ️ About & Support">
          <div className="grid gap-3 sm:grid-cols-2">
            {[
              ["Help Center", LifeBuoy],
              ["Report a Bug", MessageCircleWarning],
              ["Contact Support", Mail],
              ["Privacy Policy", Shield],
              ["Terms of Service", Lock],
              ["App Version", Info],
            ].map(([label, Icon]) => (
              <button key={label as string} type="button" className="flex items-center justify-between rounded-[12.5px] border border-blue-100 bg-white p-4 text-left shadow-sm transition hover:bg-blue-50">
                <span className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <Icon className="h-4 w-4 text-brand-600" />
                  {label as string}
                </span>
                <ChevronRight className="h-4 w-4 text-slate-400" />
              </button>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
