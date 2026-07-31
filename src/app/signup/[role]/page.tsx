import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthPage } from "../../../features/authentication";
import { authRoles } from "../../../features/authentication/constants";
import type { AuthRoleId } from "../../../features/authentication/types";

export const metadata: Metadata = {
  title: "Sign up | EquiX",
  description: "Create a role-aware EquiX account in a polished light-mode flow.",
};

function isAuthRoleId(role: string): role is AuthRoleId {
  return authRoles.some((entry) => entry.id === role);
}

export default async function SignupRolePage({
  params,
  searchParams,
}: {
  params: Promise<{ role: string }>;
  searchParams: Promise<{ next?: string }>;
}) {
  const { role } = await params;
  const { next } = await searchParams;

  if (!isAuthRoleId(role)) {
    redirect("/signup/student");
  }

  return <AuthPage mode="signup" initialRole={role} authPathPrefix="/signup" nextPath={next || "/dashboard"} />;
}
