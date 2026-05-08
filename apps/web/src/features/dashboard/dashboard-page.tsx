import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  dashboardSummary,
  dashboardKpis,
  mockApprovals,
  mockRequisitions,
  mockTasks,
  mockVendors,
  requisitionsByStatus,
} from "@/lib/mock-data";

const currency = new Intl.NumberFormat("en-MY", {
  style: "currency",
  currency: "MYR",
  maximumFractionDigits: 0,
});

function statusVariant(status: string) {
  if (status === "active" || status === "approved") {
    return "default" as const;
  }

  if (status === "blocked" || status === "pending") {
    return "destructive" as const;
  }

  return "secondary" as const;
}

function KpiCard({ kpi }: { kpi: (typeof dashboardKpis)[number] }) {
  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle>{kpi.title}</CardTitle>
        <CardDescription>{kpi.description}</CardDescription>
        <CardAction>
          <Badge
            variant={kpi.tone === "destructive" ? "destructive" : "secondary"}
          >
            {kpi.action}
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-semibold tracking-normal">
          {kpi.value}
        </div>
      </CardContent>
      <CardFooter>
        <p className="text-xs text-muted-foreground">{kpi.footer}</p>
      </CardFooter>
    </Card>
  );
}

export function DashboardPage() {
  const activeRequisitions = requisitionsByStatus("active");
  const activeBudget = activeRequisitions.reduce(
    (total, requisition) => total + requisition.budget,
    0,
  );
  const totalBudget = mockRequisitions.reduce(
    (total, requisition) => total + requisition.budget,
    0,
  );
  const budgetProgress = Math.round((activeBudget / totalBudget) * 100);

  return (
    <div className="flex flex-col gap-4 p-4 lg:p-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-normal">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Procurement workload, requisition activity, and approval pressure.
        </p>
      </div>

      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {dashboardKpis.map((kpi) => (
          <KpiCard key={kpi.id} kpi={kpi} />
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-[1fr_360px]">
        <Card>
          <CardHeader>
            <CardTitle>Requisition pipeline</CardTitle>
            <CardDescription>
              All counts are derived from the structured requisition dataset.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>RFQ</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Due</TableHead>
                  <TableHead className="text-right">Budget</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockRequisitions.slice(0, 7).map((requisition) => (
                  <TableRow key={requisition.id}>
                    <TableCell>
                      <div className="font-medium">{requisition.id}</div>
                      <div className="text-xs text-muted-foreground">
                        {requisition.title}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusVariant(requisition.status)}>
                        {requisition.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{requisition.owner}</TableCell>
                    <TableCell>{requisition.dueDate}</TableCell>
                    <TableCell className="text-right">
                      {currency.format(requisition.budget)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Active budget exposure</CardTitle>
              <CardDescription>
                {currency.format(activeBudget)} in active requisitions.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              <Progress value={budgetProgress} />
              <div className="text-xs text-muted-foreground">
                {budgetProgress}% of total mocked requisition budget.
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Inbox pressure</CardTitle>
              <CardDescription>
                Tasks and approvals using the same mock records as navigation
                counts.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {mockTasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-start justify-between gap-3 border-b pb-2 last:border-b-0 last:pb-0"
                >
                  <div>
                    <div className="text-sm font-medium">{task.title}</div>
                    <div className="text-xs text-muted-foreground">
                      {task.relatedRequisitionId} · due {task.dueDate}
                    </div>
                  </div>
                  <Badge variant={statusVariant(task.status)}>
                    {task.status}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Records</CardTitle>
              <CardDescription>
                Approved vendors and approval records.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3">
              <div className="border p-3">
                <div className="text-2xl font-semibold">
                  {dashboardSummary.approvedVendors}
                </div>
                <div className="text-xs text-muted-foreground">
                  approved vendors of {mockVendors.length}
                </div>
              </div>
              <div className="border p-3">
                <div className="text-2xl font-semibold">
                  {mockApprovals.length}
                </div>
                <div className="text-xs text-muted-foreground">
                  approval records
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
