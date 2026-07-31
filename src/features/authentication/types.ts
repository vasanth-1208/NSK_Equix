export type AuthMode = "login" | "signup" | "forgot-password";

export type AuthRoleId = "student" | "contributor" | "organization" | "administrator";

export interface AuthRole {
  id: AuthRoleId;
  name: string;
  tagline: string;
  description: string;
  accent: string;
  borderClass: string;
  badgeClass: string;
  bullets: string[];
}

