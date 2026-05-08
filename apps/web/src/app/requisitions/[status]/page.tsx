import { notFound } from "next/navigation";

import { RequisitionListPage } from "@/features/requisitions/requisition-list-page";
import { RequisitionWorkspacePage } from "@/features/requisition-workspace/requisition-workspace";
import type { RequisitionStatus } from "@/lib/mock-data";
import { requisitionWorkspace } from "@/lib/requisition-workspace-mock";

const statusLabels: Record<RequisitionStatus, string> = {
  draft: "Draft",
  active: "Active",
  awarded: "Awarded",
  closed: "Closed",
  archived: "Archived",
};

export default async function RequisitionStatusPage({
  params,
}: {
  params: Promise<{ status: string }>;
}) {
  const { status } = await params;

  if (
    status === requisitionWorkspace.id ||
    status === requisitionWorkspace.number
  ) {
    return <RequisitionWorkspacePage />;
  }

  if (!(status in statusLabels)) {
    notFound();
  }

  const typedStatus = status as RequisitionStatus;
  const label = statusLabels[typedStatus];

  return (
    <RequisitionListPage
      status={typedStatus}
      title={`${label} Requisitions`}
      description={`${label} requisitions filtered from the same structured requisition records used by the dashboard.`}
    />
  );
}
