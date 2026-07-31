import type { Metadata } from "next";
import { AuthPage } from "../../features/authentication";

export const metadata: Metadata = {
  title: "Reset password | EquiX",
  description: "Recover access to your EquiX account with a secure reset flow.",
};

export default function ForgotPasswordPage() {
  return <AuthPage mode="forgot-password" />;
}
