import { AppShell } from "@/components/layout/app-shell";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  mockApprovals,
  mockNotifications,
  mockProjects,
  mockRequisitions,
  mockTasks,
  mockVendors,
  requisitionsByStatus,
  type RequisitionStatus,
} from "@/lib/mock-data";

type Row = Record<string, string | number>;

const pageRows: Record<string, Row[]> = {
  Projects: mockProjects.map((project) => ({
    Project: project.name,
    Manager: project.manager,
    ID: project.id,
  })),
  Tasks: mockTasks.map((task) => ({
    Task: task.title,
    Status: task.status,
    RFQ: task.relatedRequisitionId,
    Due: task.dueDate,
  })),
  Approvals: mockApprovals.map((approval) => ({
    Approval: approval.title,
    Stage: approval.stage,
    RFQ: approval.relatedRequisitionId,
  })),
  Notifications: mockNotifications.map((notification) => ({
    Notification: notification.title,
    Time: notification.createdAt,
  })),
  Vendors: mockVendors.map((vendor) => ({
    Vendor: vendor.name,
    Status: vendor.status,
    ID: vendor.id,
  })),
  Reports: [
    {
      Report: "Procurement workload",
      Status: "mocked",
      Owner: "Reporting Engine",
    },
    {
      Report: "Vendor approval exposure",
      Status: "mocked",
      Owner: "Reporting Engine",
    },
  ],
  Settings: [
    {
      Setting: "Mock data",
      Value: "NEXT_PUBLIC_USE_MOCK_DATA",
      Status: "enabled",
    },
    { Setting: "API URL", Value: "NEXT_PUBLIC_API_URL", Status: "required" },
  ],
  Privacy: [
    { Section: "Data handling", Status: "draft", Owner: "Legal" },
    { Section: "Tenant isolation", Status: "draft", Owner: "Security" },
  ],
  Terms: [
    { Section: "Service terms", Status: "draft", Owner: "Legal" },
    { Section: "Acceptable use", Status: "draft", Owner: "Legal" },
  ],
  Support: [
    { Channel: "Help desk", Status: "available", Owner: "Operations" },
    { Channel: "Incident support", Status: "available", Owner: "Operations" },
  ],
};

function RequisitionRows({ status }: { status?: RequisitionStatus }) {
  const requisitions = status ? requisitionsByStatus(status) : mockRequisitions;

  return requisitions.map((requisition) => ({
    RFQ: requisition.id,
    Title: requisition.title,
    Status: requisition.status,
    Owner: requisition.owner,
    Budget: requisition.budget.toLocaleString("en-MY"),
  }));
}

function DataTable({ rows }: { rows: Row[] }) {
  const headers = Object.keys(rows[0] ?? {});

  return (
    <Table>
      <TableHeader>
        <TableRow>
          {headers.map((header) => (
            <TableHead key={header}>{header}</TableHead>
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row, index) => (
          <TableRow key={index}>
            {headers.map((header) => (
              <TableCell key={header}>
                {header.toLowerCase().includes("status") ||
                header.toLowerCase().includes("stage") ? (
                  <Badge variant="secondary">{row[header]}</Badge>
                ) : (
                  row[header]
                )}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export function ScaffoldPage({
  title,
  description,
  rows,
  secondarySidebar = false,
}: {
  title: string;
  description: string;
  rows: Row[];
  secondarySidebar?: boolean;
}) {
  return (
    <AppShell secondarySidebar={secondarySidebar}>
      <div className="flex flex-col gap-4 p-4 lg:p-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-normal">{title}</h1>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>{title}</CardTitle>
            <CardDescription>
              {rows.length} structured mock records from the central mock data
              layer.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <DataTable rows={rows} />
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}

export function standardRows(title: string) {
  return pageRows[title] ?? [];
}

export function requisitionRows(status?: RequisitionStatus) {
  return RequisitionRows({ status });
}
