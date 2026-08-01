"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { AppFrame } from "../app-shell/AppFrame";
import LegacyHomePage from "../../../Pages_legacy/src/views/HomePage.jsx";
import { initialDataset } from "../../../Pages_legacy/server/seed/seedData.js";

export function StudentHomeLegacyPage() {
  const router = useRouter();

  const handleSetActiveTab = useCallback(
    (tab: string) => {
      if (tab === "achievements") {
        router.push("/achievements");
        return;
      }

      router.push("/dashboard");
    },
    [router]
  );

  return (
    <AppFrame>
      <LegacyHomePage data={initialDataset} setActiveTab={handleSetActiveTab} />
    </AppFrame>
  );
}
