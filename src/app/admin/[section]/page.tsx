"use client";

import { useParams } from "next/navigation";

export default function AdminSectionPage() {
  const params = useParams<{ section?: string }>();
  const section = params?.section ?? "dashboard";
  const isAdminArea = section.length > 0;

  if (!isAdminArea) {
    return null;
  }

  return (
    <div className="fixed inset-0 overflow-hidden bg-white">
      <iframe
        src="/admin-dashboard/index.html"
        title="EquiX Admin Dashboard"
        className="h-full w-full border-0"
      />
    </div>
  );
}
