import { AppShell } from "@/components/layout/app-shell";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { Requisition, RequisitionStatus } from "@/lib/mock-data";
import { mockRequisitions, requisitionsByStatus } from "@/lib/mock-data";

import { RequisitionDataTable } from "./requisition-data-table";

export function RequisitionListPage({
  status,
  title = "Requisitions",
  description = "Complete requisition pipeline grouped from the central mock dataset.",
}: {
  status?: RequisitionStatus;
  title?: string;
  description?: string;
}) {
  const requisitions: Requisition[] = status
    ? requisitionsByStatus(status)
    : mockRequisitions;

  return (
    <AppShell>
      <div className="flex flex-col gap-4 p-4 lg:p-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-normal">{title}</h1>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>{title}</CardTitle>
            <CardDescription>
              {requisitions.length} structured requisition records from the
              central mock data layer.
            </CardDescription>
            <CardAction>
              <span className="text-xs text-muted-foreground">DataTable</span>
            </CardAction>
          </CardHeader>
          <CardContent>
            <RequisitionDataTable requisitions={requisitions} title={title} />
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
