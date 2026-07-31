import type { Metadata } from "next";
import { AuthPage } from "../../features/authentication";

export const metadata: Metadata = {
  title: "Sign up | EquiX",
  description: "Create a role-aware EquiX account in a polished light-mode flow.",
};

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  return <AuthPage mode="signup" nextPath={next || "/dashboard"} />;
}
