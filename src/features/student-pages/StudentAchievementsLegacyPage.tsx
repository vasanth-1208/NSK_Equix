"use client";

import { AppFrame } from "../app-shell/AppFrame";
import LegacyAchievementsPage from "../../../Pages_legacy/src/views/AchievementsPage.jsx";
import { initialDataset } from "../../../Pages_legacy/server/seed/seedData.js";

export function StudentAchievementsLegacyPage() {
  return (
    <AppFrame>
      <LegacyAchievementsPage achievementsData={initialDataset.achievements} />
    </AppFrame>
  );
}
