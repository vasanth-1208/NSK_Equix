"use client";

import { Leaderboard } from "../../../features/contributor-dashboard/pages/Leaderboard";
import { useContributorDashboard } from "../../../features/contributor-dashboard/ContributorDashboardProvider";

export default function ContributorLeaderboardPage() {
  const { leaderboard } = useContributorDashboard();
  return <Leaderboard entries={leaderboard} />;
}
