import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthPage } from "../../../features/authentication";
import { authRoles } from "../../../features/authentication/constants";
import type { AuthRoleId } from "../../../features/authentication/types";

export const metadata: Metadata = {
  title: "Login | EquiX",
  description: "Sign in to EquiX with a role-based, light-mode experience.",
};

function isAuthRoleId(role: string): role is AuthRoleId {
  return authRoles.some((entry) => entry.id === role);
}

export default async function LoginRolePage({
  params,
  searchParams,
}: {
  params: Promise<{ role: string }>;
  searchParams: Promise<{ next?: string }>;
}) {
  const { role } = await params;
  const { next } = await searchParams;

  if (!isAuthRoleId(role)) {
    redirect("/login/student");
  }

  return <AuthPage mode="login" initialRole={role} authPathPrefix="/login" nextPath={next || "/dashboard"} />;
}
