"use client";

import Link from "next/link";
import { useMemo, useState, type FormEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, Lock, Mail, ShieldCheck, Sparkles, Users, type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { Card } from "../../components/ui/Card";
import { Heading } from "../../components/ui/Heading";
import { Text } from "../../components/ui/Text";
import { cn } from "../../lib/utils";
import { buildAuthHref, createAuthSession } from "../../lib/auth-session";
import { authModeConfig, authRoles } from "./constants";
import type { AuthMode, AuthRoleId } from "./types";

interface AuthPageProps {
  mode: AuthMode;
  nextPath?: string;
  initialRole?: AuthRoleId;
  authPathPrefix: "/login" | "/signup";
}

function Field({
  label,
  type,
  name,
  placeholder,
  autoComplete,
  icon: Icon,
  required = true,
}: {
  label: string;
  type: string;
  name: string;
  placeholder: string;
  autoComplete?: string;
  icon: LucideIcon;
  required?: boolean;
}) {
  return (
    <label className="space-y-2 block">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-500" />
        <input
          type={type}
          name={name}
          required={required}
          autoComplete={autoComplete}
          placeholder={placeholder}
          className="w-full rounded-2xl border border-blue-100 bg-white px-10 py-3 text-slate-900 placeholder:text-slate-400 shadow-[0_12px_30px_rgba(37,99,235,0.05)] outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-100"
        />
      </div>
    </label>
  );
}

function AuthModeLink({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full px-4 py-2 text-sm font-medium transition",
        active
          ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
          : "bg-blue-50 text-slate-600 hover:bg-blue-100 hover:text-slate-900"
      )}
    >
      {children}
    </button>
  );
}

export function AuthPage({ mode, nextPath = "/dashboard", initialRole = "student", authPathPrefix }: AuthPageProps) {
  const [selectedRole, setSelectedRole] = useState<AuthRoleId>(initialRole);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();
  const modeConfig = authModeConfig[mode];

  const selectedRoleData = useMemo(
    () => authRoles.find((role) => role.id === selectedRole) ?? authRoles[0],
    [selectedRole]
  );

  const modeTabs = [
    { href: buildAuthHref(`/login/${selectedRole}`, nextPath), label: "Login", active: mode === "login" },
    { href: buildAuthHref(`/signup/${selectedRole}`, nextPath), label: "Sign up", active: mode === "signup" },
    { href: buildAuthHref(`/forgot-password/${selectedRole}`, nextPath), label: "Forgot password", active: mode === "forgot-password" },
  ];

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (mode === "forgot-password") {
      router.push(`/login/${selectedRole}?reset=sent`);
      return;
    }

    const formData = new FormData(event.currentTarget);
    setIsSubmitting(true);
    const resolvedNextPath =
      nextPath === "/dashboard" && selectedRole !== "student" ? "/contributor/dashboard" : nextPath;

    try {
      await createAuthSession({
        role: selectedRole,
        mode,
        email: String(formData.get("email") || ""),
        name: String(formData.get("name") || ""),
        nextPath: resolvedNextPath,
      });

      router.push(resolvedNextPath);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-[calc(100vh-0px)] overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(219,234,254,0.9),_transparent_40%),linear-gradient(180deg,_#ffffff_0%,_#f8fbff_100%)]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -left-32 top-8 h-72 w-72 rounded-full bg-blue-200/35 blur-3xl" />
        <div className="absolute right-0 top-24 h-80 w-80 rounded-full bg-sky-200/35 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-cyan-100/60 blur-3xl" />
      </div>

      <main className="relative z-10 mx-auto grid min-h-screen w-full max-w-7xl items-start gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <section className="space-y-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="inline-flex items-center gap-2 group focus:outline-none">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-sky-400 text-white shadow-lg shadow-blue-500/20">
                <span className="font-display text-lg font-black">E</span>
              </div>
              <span className="font-display text-lg font-bold tracking-tight text-slate-900">
                EquiX<span className="text-blue-600">.</span>
              </span>
            </Link>
          </div>

          <div className="space-y-5">
            <Badge variant="primary" className="bg-white/85 text-blue-700 border-blue-200 px-3 py-1.5">
              <Sparkles className="mr-1 h-3.5 w-3.5" />
              Production-grade access
            </Badge>

            <div className="max-w-2xl space-y-4">
              <Heading level={1} variant="primary">
                {modeConfig.title}
              </Heading>
              <Text variant="lead" className="max-w-xl text-slate-600">
                {modeConfig.description}
              </Text>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {authRoles.map((role, index) => {
              const active = selectedRole === role.id;

              return (
                <motion.button
                  key={role.id}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => router.push(buildAuthHref(`${authPathPrefix}/${role.id}`, nextPath))}
                  className={cn(
                    "group rounded-3xl border p-5 text-left shadow-[0_16px_40px_rgba(37,99,235,0.06)] transition-all focus:outline-none focus:ring-4 focus:ring-blue-100",
                    active ? "border-blue-400 bg-white" : role.borderClass
                  )}
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <div className={cn("h-1 w-16 rounded-full bg-gradient-to-r", role.accent)} />
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-base font-semibold text-slate-900">{role.name}</p>
                      <p className="text-sm text-blue-600">{role.tagline}</p>
                    </div>
                    <span
                      className={cn(
                        "rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em]",
                        role.badgeClass
                      )}
                    >
                      {active ? "Selected" : "Role"}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-600">{role.description}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {role.bullets.map((bullet) => (
                      <span
                        key={bullet}
                        className="rounded-full border border-blue-100 bg-white px-3 py-1 text-xs font-medium text-slate-600"
                      >
                        {bullet}
                      </span>
                    ))}
                  </div>
                </motion.button>
              );
            })}
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { icon: ShieldCheck, label: "Secure-by-design", value: "Encrypted access" },
              { icon: Users, label: "Multi-role support", value: "Four clear personas" },
              { icon: CheckCircle2, label: "Light-mode first", value: "Readable contrast" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-blue-100 bg-white/80 p-4 shadow-[0_12px_28px_rgba(37,99,235,0.05)]"
                >
                  <Icon className="h-5 w-5 text-blue-600" />
                  <p className="mt-3 text-sm font-medium text-slate-900">{item.label}</p>
                  <p className="mt-1 text-sm text-slate-600">{item.value}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="relative">
          <Card className="overflow-hidden border border-blue-100 bg-white/85 p-0 shadow-[0_24px_80px_rgba(37,99,235,0.12)]" tilt={false} hoverGlow={false}>
            <div className="border-b border-blue-100 bg-gradient-to-r from-blue-50 to-white px-6 py-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <Badge variant="secondary" className="bg-white text-blue-700 border-blue-200">
                    {modeConfig.eyebrow}
                  </Badge>
                  <Heading level={2} className="text-slate-900">
                    {selectedRoleData.name} access
                  </Heading>
                </div>
                <div className="flex flex-wrap gap-2">
                  {modeTabs.map((tab) => (
                    <AuthModeLink key={tab.href} active={tab.active} onClick={() => router.push(tab.href)}>
                      {tab.label}
                    </AuthModeLink>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6 px-6 py-6">
              <div className="rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 via-white to-sky-50 p-5">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-blue-100">
                    <Lock className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-base font-semibold text-slate-900">Selected role</p>
                    <p className="text-sm text-slate-600">
                      {selectedRoleData.name} · {selectedRoleData.tagline}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-600">
                  {selectedRoleData.description}
                </p>
              </div>

              <form className="space-y-5" onSubmit={handleSubmit}>
                {mode === "signup" && (
                  <Field
                    label="Full name"
                    type="text"
                    name="name"
                    placeholder="Aarav Mehta"
                    autoComplete="name"
                    icon={Users}
                  />
                )}

                {mode !== "forgot-password" && (
                  <>
                    <Field
                      label="Email address"
                      type="email"
                      name="email"
                      placeholder="you@equix.com"
                      autoComplete="email"
                      icon={Mail}
                    />
                    <Field
                      label={mode === "signup" ? "Create password" : "Password"}
                      type="password"
                      name="password"
                      placeholder="Enter your password"
                      autoComplete={mode === "signup" ? "new-password" : "current-password"}
                      icon={Lock}
                    />
                  </>
                )}

                {mode === "signup" && (
                  <Field
                    label="Confirm password"
                    type="password"
                    name="confirmPassword"
                    placeholder="Repeat your password"
                    autoComplete="new-password"
                    icon={Lock}
                  />
                )}

                {mode !== "forgot-password" && (
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <label className="flex items-center gap-2 text-sm text-slate-600">
                      <input
                        type="checkbox"
                        name="remember"
                        className="h-4 w-4 rounded border-blue-300 text-blue-600 focus:ring-blue-500"
                      />
                      Remember this device
                    </label>
                    <Link href={buildAuthHref(`/forgot-password/${selectedRole}`, nextPath)} className="text-sm font-medium text-blue-600 hover:text-blue-700">
                      Forgot password?
                    </Link>
                  </div>
                )}

                {mode === "signup" && (
                  <label className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/50 p-4 text-sm text-slate-600">
                    <input
                      type="checkbox"
                      name="terms"
                      required
                      className="mt-0.5 h-4 w-4 rounded border-blue-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span>
                      I agree to the EquiX terms, privacy policy, and role-based account access guidelines.
                    </span>
                  </label>
                )}

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full justify-center"
                  glow
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Saving..." : modeConfig.submitLabel}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </form>

              {mode !== "forgot-password" ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="h-px flex-1 bg-blue-100" />
                    <span className="text-xs font-medium uppercase tracking-[0.24em] text-slate-400">
                      or continue with
                    </span>
                    <span className="h-px flex-1 bg-blue-100" />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3">
                    {["Google", "Microsoft", "School SSO"].map((provider) => (
                      <button
                        key={provider}
                        type="button"
                        className="rounded-2xl border border-blue-100 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-blue-300 hover:bg-blue-50"
                      >
                        {provider}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-4 text-sm text-slate-600">
                  We’ll send a secure reset link to the email address you enter above.
                </div>
              )}

              <div className="rounded-2xl border border-blue-100 bg-white/80 p-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-blue-50 p-2">
                    <Sparkles className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-slate-900">Selected role summary</p>
                    <p className="text-sm text-slate-600">
                      {selectedRoleData.name} is best for {selectedRoleData.tagline.toLowerCase()}.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-blue-100 pt-2">
                <Text variant="muted">
                  {modeConfig.helperLabel}{" "}
                  {mode === "login" ? "Create one in seconds." : mode === "signup" ? "Go back to login." : "Return to sign in."}
                </Text>
                <Link
                  href={mode === "login" ? buildAuthHref(`/signup/${selectedRole}`, nextPath) : buildAuthHref(`/login/${selectedRole}`, nextPath)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
                >
                  {mode === "login" ? "Sign up" : "Login"}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Card>
        </section>
      </main>
    </div>
  );
}
