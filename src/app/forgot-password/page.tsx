import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Reset password | EquiX",
  description: "Recover access to your EquiX account with a secure reset flow.",
};

export default function ForgotPasswordPage() {
  redirect("/forgot-password/student");
}
