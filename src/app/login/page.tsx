import type { Metadata } from "next";
import { AuthPage } from "../../features/authentication";

export const metadata: Metadata = {
  title: "Login | EquiX",
  description: "Sign in to EquiX with a role-based, light-mode experience.",
};

export default function LoginPage() {
  return <AuthPage mode="login" />;
}
