"use client";

import { Leaderboard } from "../../../features/coordinator-dashboard/pages/Leaderboard";
import { useCoordinatorDashboard } from "../../../features/coordinator-dashboard/CoordinatorDashboardProvider";

export default function CoordinatorLeaderboardPage() {
  const { leaderboard } = useCoordinatorDashboard();
  return <Leaderboard entries={leaderboard} />;
}
