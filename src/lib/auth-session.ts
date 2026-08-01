import type { AuthRoleId } from "../features/authentication/types";

export interface AuthSession {
  sessionId: string;
  role: AuthRoleId;
  email?: string;
  name?: string;
  mode: "login" | "signup";
  nextPath: string;
  createdAt: string;
  updatedAt: string;
}

const AUTH_SESSION_ENDPOINT = "/api/auth/session";

export function buildAuthHref(pathname: string, nextPath: string) {
  const searchParams = new URLSearchParams();
  searchParams.set("next", nextPath);
  return `${pathname}?${searchParams.toString()}`;
}

export function resolveDashboardPath(role: AuthRoleId, nextPath = "/dashboard") {
  if (nextPath !== "/dashboard") {
    return nextPath;
  }

  if (role === "contributor") {
    return "/contributor/dashboard";
  }

  if (role === "administrator") {
    return "/admin/dashboard";
  }

  return nextPath;
}

export async function createAuthSession(
  session: Omit<AuthSession, "sessionId" | "createdAt" | "updatedAt">
): Promise<AuthSession> {
  const response = await fetch(AUTH_SESSION_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(session),
  });

  if (!response.ok) {
    throw new Error("Unable to create auth session.");
  }

  const payload = (await response.json()) as { session?: AuthSession };
  if (!payload.session) {
    throw new Error("Auth session response was empty.");
  }

  return payload.session;
}

export async function readAuthSession(): Promise<AuthSession | null> {
  const response = await fetch(AUTH_SESSION_ENDPOINT, {
    method: "GET",
    cache: "no-store",
  });

  if (response.status === 404 || response.status === 401) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Unable to read auth session.");
  }

  const payload = (await response.json()) as { session?: AuthSession | null };
  return payload.session ?? null;
}

export async function clearAuthSession() {
  await fetch(AUTH_SESSION_ENDPOINT, {
    method: "DELETE",
  });
}
