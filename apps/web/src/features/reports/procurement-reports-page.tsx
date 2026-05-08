import {
  Bot,
  CalendarClock,
  Download,
  FileSpreadsheet,
  Gauge,
  LineChart,
  RefreshCcw,
  Send,
} from "lucide-react";

import { AppShell } from "@/components/layout/app-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import { Separator } from "@/components/ui/separator";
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
  mockApprovals,
  mockProjects,
  mockRequisitions,
  mockSystemStatuses,
  mockTasks,
} from "@/lib/mock-data";
import {
  requisitionWorkspace,
  workspaceAiInsights,
  workspaceAwards,
  workspaceComparisonRuns,
  workspaceDerived,
  workspaceDocuments,
  workspaceQuotations,
  workspaceRfqRounds,
} from "@/lib/requisition-workspace-mock";

const currency = new Intl.NumberFormat("en-MY", {
  style: "currency",
  currency: "MYR",
  maximumFractionDigits: 0,
});

type SavedReport = {
  id: string;
  name: string;
  owner: string;
  cadence: string;
  dataset: string;
  status: "ready" | "scheduled" | "draft";
  lastRun: string;
};

type AiReportJob = {
  id: string;
  title: string;
  source: string;
  state: "queued" | "review" | "ready";
  confidence: number;
};

const activeBudget = mockRequisitions
  .filter((requisition) => requisition.status === "active")
  .reduce((total, requisition) => total + requisition.budget, 0);
const totalBudget = mockRequisitions.reduce(
  (total, requisition) => total + requisition.budget,
  0,
);
const awardedSpend = workspaceAwards.reduce(
  (total, award) => total + award.value,
  0,
);
const savings = workspaceAwards.reduce(
  (total, award) => total + award.savings,
  0,
);
const savingsRate = Math.round((savings / (awardedSpend + savings)) * 100);
const quotationValue = workspaceQuotations.reduce(
  (total, quotation) => total + quotation.extractedTotal,
  0,
);
const documentCompletion = Math.round(
  (workspaceDocuments.filter((document) => document.ocrState === "complete")
    .length /
    workspaceDocuments.length) *
    100,
);

const reportKpis = [
  {
    label: "Active spend exposure",
    value: currency.format(activeBudget),
    description: `${dashboardSummary.activeBudgetExposurePercent}% of requisition budget is active.`,
    badge: `${mockRequisitions.filter((requisition) => requisition.status === "active").length} RFQs`,
  },
  {
    label: "Awarded spend",
    value: currency.format(awardedSpend),
    description: `${currency.format(savings)} validated savings from latest award.`,
    badge: `${savingsRate}% saved`,
  },
  {
    label: "Quotation pool",
    value: currency.format(quotationValue),
    description: `${workspaceQuotations.length} normalized supplier quotations in reporting scope.`,
    badge: `${workspaceDerived.averageOcrConfidence}% OCR`,
  },
  {
    label: "Operational pressure",
    value: `${mockTasks.length + mockApprovals.length}`,
    description:
      "Open task and approval records connected to procurement flow.",
    badge: `${dashboardSummary.highRiskRequisitions} risk`,
  },
];

const savedReports: SavedReport[] = [
  {
    id: "RPT-001",
    name: "Procurement command summary",
    owner: "Reporting Engine",
    cadence: "Daily 08:00",
    dataset: `${mockProjects.length} projects, ${mockRequisitions.length} requisitions`,
    status: "ready",
    lastRun: "2026-05-08 08:00",
  },
  {
    id: "RPT-002",
    name: "Vendor compliance and participation",
    owner: "Vendor Master",
    cadence: "Weekly Monday",
    dataset: `${workspaceDerived.invitedVendorCount} invited vendors`,
    status: "scheduled",
    lastRun: "2026-05-06 07:30",
  },
  {
    id: "RPT-003",
    name: "Award savings and BAFO movement",
    owner: "Sourcing Operations",
    cadence: "After award",
    dataset: `${workspaceComparisonRuns.length} comparison runs`,
    status: "ready",
    lastRun: "2026-05-21 17:10",
  },
  {
    id: "RPT-004",
    name: "Document extraction health",
    owner: "AI OCR Engine",
    cadence: "Every 4 hours",
    dataset: `${workspaceDocuments.length} workspace documents`,
    status: "draft",
    lastRun: "Pending",
  },
];

const aiReportJobs: AiReportJob[] = workspaceAiInsights.map(
  (insight, index) => ({
    id: `AIR-${String(index + 1).padStart(3, "0")}`,
    title: insight.title,
    source: insight.action,
    state:
      insight.severity === "high" ? "review" : index === 1 ? "queued" : "ready",
    confidence:
      insight.severity === "high"
        ? 91
        : insight.severity === "medium"
          ? 84
          : 78,
  }),
);

const exportSchedule = [
  {
    id: "EXP-001",
    name: "Finance controller pack",
    target: "Email PDF",
    cadence: "Daily until approval",
    nextRun: "2026-05-09 08:00",
  },
  {
    id: "EXP-002",
    name: "Vendor score workbook",
    target: "XLSX",
    cadence: "Weekly",
    nextRun: "2026-05-11 07:00",
  },
  {
    id: "EXP-003",
    name: "Executive savings pulse",
    target: "Dashboard snapshot",
    cadence: "Month end",
    nextRun: "2026-05-31 18:00",
  },
];

const healthSignals = [
  {
    label: "Reporting refresh",
    value:
      mockSystemStatuses.find((status) => status.name === "Reporting Engine")
        ?.detail ?? "Operational",
  },
  {
    label: "Comparison readiness",
    value: `${workspaceComparisonRuns.at(-1)?.label} available`,
  },
  {
    label: "Document completion",
    value: `${documentCompletion}% OCR complete`,
  },
  {
    label: "Approval SLA",
    value: `${requisitionWorkspace.slaHoursRemaining} hours remaining`,
  },
];

function statusVariant(status: string) {
  if (["ready", "operational"].includes(status)) {
    return "default" as const;
  }

  if (["review", "draft"].includes(status)) {
    return "destructive" as const;
  }

  return "secondary" as const;
}

function KpiCard({ kpi }: { kpi: (typeof reportKpis)[number] }) {
  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle>{kpi.label}</CardTitle>
        <CardDescription>{kpi.description}</CardDescription>
        <CardAction>
          <Badge variant="secondary">{kpi.badge}</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-semibold tracking-normal">
          {kpi.value}
        </div>
      </CardContent>
    </Card>
  );
}

export function ProcurementReportsPage() {
  const activeBudgetPercent = Math.round((activeBudget / totalBudget) * 100);

  return (
    <AppShell>
      <div className="flex flex-col gap-4 p-4 lg:p-6">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between">
          <div className="flex min-w-0 flex-col gap-1">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <LineChart className="size-4" />
              Reporting command center
            </div>
            <h1 className="text-2xl font-semibold tracking-normal">Reports</h1>
            <p className="max-w-3xl text-sm text-muted-foreground">
              Procurement KPIs, saved reporting views, AI-generated reporting
              work, and export operations from the same sourcing data.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline">
              <RefreshCcw data-icon="inline-start" />
              Refresh
            </Button>
            <Button>
              <Download data-icon="inline-start" />
              Export command pack
            </Button>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {reportKpis.map((kpi) => (
            <KpiCard key={kpi.label} kpi={kpi} />
          ))}
        </div>

        <div className="grid gap-4 xl:grid-cols-[1fr_360px]">
          <div className="flex flex-col gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Saved report list</CardTitle>
                <CardDescription>
                  Operational reporting views available to procurement, finance,
                  and AI operations.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Report</TableHead>
                      <TableHead>Owner</TableHead>
                      <TableHead>Cadence</TableHead>
                      <TableHead>Dataset</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {savedReports.map((report) => (
                      <TableRow key={report.id}>
                        <TableCell>
                          <div className="font-medium">{report.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {report.id} · last run {report.lastRun}
                          </div>
                        </TableCell>
                        <TableCell>{report.owner}</TableCell>
                        <TableCell>{report.cadence}</TableCell>
                        <TableCell>{report.dataset}</TableCell>
                        <TableCell>
                          <Badge variant={statusVariant(report.status)}>
                            {report.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <div className="grid gap-4 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Spend and savings summary</CardTitle>
                  <CardDescription>
                    Budget exposure, award value, and savings from the active
                    sourcing workspace.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span>Active budget exposure</span>
                      <span className="tabular-nums text-muted-foreground">
                        {activeBudgetPercent}%
                      </span>
                    </div>
                    <Progress value={activeBudgetPercent} />
                  </div>
                  <Separator />
                  <div className="grid grid-cols-3 gap-3">
                    <div className="flex flex-col gap-1">
                      <span className="text-xs text-muted-foreground">
                        Budget
                      </span>
                      <span className="font-medium">
                        {currency.format(totalBudget)}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs text-muted-foreground">
                        Awarded
                      </span>
                      <span className="font-medium">
                        {currency.format(awardedSpend)}
                      </span>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs text-muted-foreground">
                        Savings
                      </span>
                      <span className="font-medium">
                        {currency.format(savings)}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Operational health</CardTitle>
                  <CardDescription>
                    Current reporting dependencies and procurement workflow
                    readiness.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-3">
                  {healthSignals.map((signal) => (
                    <div key={signal.label} className="flex items-start gap-3">
                      <Gauge className="mt-0.5 size-4 text-muted-foreground" />
                      <div className="min-w-0">
                        <div className="text-sm font-medium">
                          {signal.label}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {signal.value}
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <Card>
              <CardHeader>
                <CardTitle>AI reporting queue</CardTitle>
                <CardDescription>
                  Draft reporting narratives generated from workspace AI
                  insights.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                {aiReportJobs.map((job) => (
                  <div key={job.id} className="flex flex-col gap-2 border p-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-sm font-medium">{job.title}</div>
                        <div className="text-xs text-muted-foreground">
                          {job.id} · {job.source}
                        </div>
                      </div>
                      <Badge variant={statusVariant(job.state)}>
                        {job.state}
                      </Badge>
                    </div>
                    <Progress value={job.confidence} />
                    <div className="flex items-center justify-between gap-3 text-xs text-muted-foreground">
                      <span>confidence</span>
                      <span className="tabular-nums">{job.confidence}%</span>
                    </div>
                  </div>
                ))}
              </CardContent>
              <CardFooter>
                <Button variant="outline" size="sm">
                  <Bot data-icon="inline-start" />
                  Review AI drafts
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Export schedule</CardTitle>
                <CardDescription>
                  Mock report distribution jobs for operational stakeholders.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                {exportSchedule.map((item) => (
                  <div key={item.id} className="flex items-start gap-3">
                    <CalendarClock className="mt-0.5 size-4 text-muted-foreground" />
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium">{item.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {item.target} · {item.cadence}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        next {item.nextRun}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
              <CardFooter className="gap-2">
                <Button variant="outline" size="sm">
                  <FileSpreadsheet data-icon="inline-start" />
                  XLSX
                </Button>
                <Button size="sm">
                  <Send data-icon="inline-start" />
                  Send pack
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Reporting scope</CardTitle>
                <CardDescription>
                  Live mock coverage from requisition, RFQ, comparison, and
                  document records.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-2">
                <div className="flex flex-col gap-1 border p-2">
                  <span className="text-lg font-semibold">
                    {workspaceRfqRounds.length}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    RFQ rounds
                  </span>
                </div>
                <div className="flex flex-col gap-1 border p-2">
                  <span className="text-lg font-semibold">
                    {workspaceComparisonRuns.length}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    comparisons
                  </span>
                </div>
                <div className="flex flex-col gap-1 border p-2">
                  <span className="text-lg font-semibold">
                    {workspaceDocuments.length}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    documents
                  </span>
                </div>
                <div className="flex flex-col gap-1 border p-2">
                  <span className="text-lg font-semibold">
                    {workspaceQuotations.length}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    quotations
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
