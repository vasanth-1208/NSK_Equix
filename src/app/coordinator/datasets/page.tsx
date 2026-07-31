"use client";

import { QuestionDatasetPage } from "../../../features/coordinator-dashboard/pages/QuestionDataset";
import { useCoordinatorDashboard } from "../../../features/coordinator-dashboard/CoordinatorDashboardProvider";

export default function CoordinatorDatasetsPage() {
  const { datasets, setDatasets } = useCoordinatorDashboard();
  return <QuestionDatasetPage datasets={datasets} setDatasets={setDatasets} />;
}
