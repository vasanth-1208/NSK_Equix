import type { AuthMode, AuthRole } from "./types";

export const authRoles: AuthRole[] = [
  {
    id: "student",
    name: "Student",
    tagline: "Learn by doing",
    description: "Step into guided practice, adaptive hints, and progress that stays personal.",
    accent: "from-blue-600 to-sky-400",
    borderClass: "border-blue-200 bg-blue-50/70",
    badgeClass: "bg-blue-100 text-blue-700 border-blue-200",
    bullets: ["Interactive practice", "Saved progress", "Instant feedback"],
  },
  {
    id: "contributor",
    name: "Contributor",
    tagline: "Contribute with clarity",
    description: "Create experiences that help every learner visualize abstract concepts faster.",
    accent: "from-sky-600 to-cyan-400",
    borderClass: "border-sky-200 bg-sky-50/70",
    badgeClass: "bg-sky-100 text-sky-700 border-sky-200",
    bullets: ["Contributor dashboards", "Shared assignments", "Learner insights"],
  },
  {
    id: "organization",
    name: "Organization",
    tagline: "Deploy at scale",
    description: "Manage teams, cohorts, and rollouts with a polished, secure access layer.",
    accent: "from-cyan-600 to-blue-500",
    borderClass: "border-cyan-200 bg-cyan-50/70",
    badgeClass: "bg-cyan-100 text-cyan-700 border-cyan-200",
    bullets: ["Team access", "Billing-ready controls", "Brand consistency"],
  },
  {
    id: "administrator",
    name: "Administrator",
    tagline: "Govern with confidence",
    description: "Keep privileged access focused, traceable, and ready for production workflows.",
    accent: "from-indigo-600 to-blue-500",
    borderClass: "border-indigo-200 bg-indigo-50/70",
    badgeClass: "bg-indigo-100 text-indigo-700 border-indigo-200",
    bullets: ["Access oversight", "Audit-friendly flows", "Policy-ready controls"],
  },
];

export const authModeConfig: Record<AuthMode, {
  title: string;
  eyebrow: string;
  description: string;
  submitLabel: string;
  helperLabel: string;
}> = {
  login: {
    eyebrow: "Welcome back",
    title: "Sign in to EquiX",
    description: "Pick your role, enter your details, and continue into a clean light-mode workspace.",
    submitLabel: "Continue",
    helperLabel: "Need an account?",
  },
  signup: {
    eyebrow: "Create access",
    title: "Join EquiX",
    description: "Set up a role-aware account with a polished onboarding experience.",
    submitLabel: "Create account",
    helperLabel: "Already have access?",
  },
  "forgot-password": {
    eyebrow: "Reset access",
    title: "Recover your password",
    description: "We’ll send a reset link so you can get back into EquiX quickly and securely.",
    submitLabel: "Send reset link",
    helperLabel: "Remembered it?",
  },
};

