import type { Metadata } from "next";
import { AuthPage } from "../../features/authentication";

export const metadata: Metadata = {
  title: "Reset password | EquiX",
  description: "Recover access to your EquiX account with a secure reset flow.",
};

export default async function ForgotPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  return <AuthPage mode="forgot-password" nextPath={next || "/dashboard"} />;
}
