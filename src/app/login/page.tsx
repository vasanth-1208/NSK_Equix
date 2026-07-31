import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Login | EquiX",
  description: "Sign in to EquiX with a role-based, light-mode experience.",
};

export default function LoginPage() {
  redirect("/login/student");
}
