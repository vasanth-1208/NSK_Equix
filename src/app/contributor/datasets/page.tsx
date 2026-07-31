"use client";

import { QuestionDatasetPage } from "../../../features/contributor-dashboard/pages/QuestionDataset";
import { useContributorDashboard } from "../../../features/contributor-dashboard/ContributorDashboardProvider";

export default function ContributorDatasetsPage() {
  const { datasets, setDatasets } = useContributorDashboard();
  return <QuestionDatasetPage datasets={datasets} setDatasets={setDatasets} />;
}
