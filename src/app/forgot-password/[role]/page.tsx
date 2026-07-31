import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthPage } from "../../../features/authentication";
import { authRoles } from "../../../features/authentication/constants";
import type { AuthRoleId } from "../../../features/authentication/types";

export const metadata: Metadata = {
  title: "Reset password | EquiX",
  description: "Recover access to your EquiX account with a secure reset flow.",
};

function isAuthRoleId(role: string): role is AuthRoleId {
  return authRoles.some((entry) => entry.id === role);
}

export default async function ForgotPasswordRolePage({
  params,
  searchParams,
}: {
  params: Promise<{ role: string }>;
  searchParams: Promise<{ next?: string }>;
}) {
  const { role } = await params;
  const { next } = await searchParams;

  if (!isAuthRoleId(role)) {
    redirect("/forgot-password/student");
  }

  return <AuthPage mode="forgot-password" initialRole={role} authPathPrefix="/login" nextPath={next || "/dashboard"} />;
}
