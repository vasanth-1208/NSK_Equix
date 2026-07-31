import type { Metadata } from "next";
import { AuthPage } from "../../features/authentication";

export const metadata: Metadata = {
  title: "Sign up | EquiX",
  description: "Create a role-aware EquiX account in a polished light-mode flow.",
};

export default function SignupPage() {
  return <AuthPage mode="signup" />;
}
