import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Sign up | EquiX",
  description: "Create a role-aware EquiX account in a polished light-mode flow.",
};

export default function SignupPage() {
  redirect("/signup/student");
}
