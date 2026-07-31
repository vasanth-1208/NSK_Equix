import type { Metadata } from "next";
import { AuthPage } from "../../features/authentication";

export const metadata: Metadata = {
  title: "Login | EquiX",
  description: "Sign in to EquiX with a role-based, light-mode experience.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  return <AuthPage mode="login" nextPath={next || "/dashboard"} />;
}
