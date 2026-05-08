import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BriefcaseBusiness,
  CalendarClock,
  CircleDollarSign,
  ClipboardList,
  GitBranch,
  ShieldAlert,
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
  mockApprovals,
  mockProjects,
  mockRequisitions,
  mockTasks,
  type Requisition,
  type RequisitionStatus,
} from "@/lib/mock-data";
import {
  requisitionWorkspace,
  workspaceAiInsights,
  workspaceApprovals,
  workspaceDerived,
  workspaceRfqRounds,
} from "@/lib/requisition-workspace-mock";

type ProjectRisk = "low" | "watch" | "elevated";

type PortfolioProject = {
  id: string;
  name: string;
  manager: string;
  requisitions: Requisition[];
  totalBudget: number;
  activeBudget: number;
  averageRisk: number;
  highRiskCount: number;
  health: ProjectRisk;
  nextDueDate: string;
  blockerCount: number;
};

type ExposureBand = {
  label: string;
  value: number;
  helper: string;
};

const currency = new Intl.NumberFormat("en-MY", {
  style: "currency",
  currency: "MYR",
  maximumFractionDigits: 0,
});

const portfolioProjects: PortfolioProject[] = mockProjects.map((project) => {
  const requisitions = mockRequisitions.filter(
    (requisition) => requisition.projectId === project.id,
  );
  const totalBudget = requisitions.reduce(
    (total, requisition) => total + requisition.budget,
    0,
  );
  const activeBudget = requisitions
    .filter((requisition) => requisition.status === "active")
    .reduce((total, requisition) => total + requisition.budget, 0);
  const averageRisk = Math.round(
    requisitions.reduce(
      (total, requisition) => total + requisition.aiRiskScore,
      0,
    ) / requisitions.length,
  );
  const highRiskCount = requisitions.filter(
    (requisition) => requisition.aiRiskScore >= 70,
  ).length;
  const blockerCount = mockTasks.filter((task) => {
    const linkedRequisition = requisitions.find(
      (requisition) => requisition.id === task.relatedRequisitionId,
    );

    return linkedRequisition && task.status === "blocked";
  }).length;
  const nextDueDate = requisitions
    .map((requisition) => requisition.dueDate)
    .sort((a, b) => new Date(a).getTime() - new Date(b).getTime())[0];

  return {
    id: project.id,
    name: project.name,
    manager: project.manager,
    requisitions,
    totalBudget,
    activeBudget,
    averageRisk,
    highRiskCount,
    health:
      highRiskCount > 0
        ? "elevated"
        : averageRisk >= 35 || blockerCount > 0
          ? "watch"
          : "low",
    nextDueDate,
    blockerCount,
  };
});

const selectedProject =
  portfolioProjects.find(
    (project) => project.name === requisitionWorkspace.linkedProject,
  ) ?? portfolioProjects[0];

const portfolioBudget = portfolioProjects.reduce(
  (total, project) => total + project.totalBudget,
  0,
);
const portfolioActiveBudget = portfolioProjects.reduce(
  (total, project) => total + project.activeBudget,
  0,
);
const portfolioActivePercent = Math.round(
  (portfolioActiveBudget / portfolioBudget) * 100,
);
const linkedRequisitionCount = portfolioProjects.reduce(
  (total, project) => total + project.requisitions.length,
  0,
);
const elevatedProjectCount = portfolioProjects.filter(
  (project) => project.health === "elevated",
).length;

const exposureBands: ExposureBand[] = [
  {
    label: "Active buying exposure",
    value: portfolioActiveBudget,
    helper: `${portfolioActivePercent}% of portfolio budget is live with suppliers.`,
  },
  {
    label: "Workspace award exposure",
    value: workspaceDerived.awardValue,
    helper: `${currency.format(workspaceDerived.savingsAchieved)} negotiated savings recorded.`,
  },
  {
    label: "Pending approval exposure",
    value: mockApprovals
      .filter((approval) => approval.stage === "pending")
      .reduce((total, approval) => {
        const requisition = mockRequisitions.find(
          (item) => item.id === approval.relatedRequisitionId,
        );

        return total + (requisition?.budget ?? 0);
      }, 0),
    helper: "Budget currently waiting for governance action.",
  },
];

const sourcingMilestones = [
  {
    label: "Portfolio intake",
    value: `${linkedRequisitionCount} linked RFQs`,
    detail:
      "Projects aggregate sourcing demand; requisitions remain the operational work items.",
  },
  {
    label: "Supplier competition",
    value: `${workspaceDerived.participationRate}% participation`,
    detail: `${workspaceDerived.submittedQuotationCount} quotations across ${workspaceRfqRounds.length} sourcing rounds.`,
  },
  {
    label: "Governance gate",
    value: workspaceDerived.pendingApproval?.label ?? "No pending approval",
    detail: `${workspaceApprovals.filter((approval) => approval.state === "approved").length} approvals completed for the active workspace package.`,
  },
];

function healthVariant(health: ProjectRisk) {
  if (health === "elevated") {
    return "destructive" as const;
  }

  if (health === "watch") {
    return "secondary" as const;
  }

  return "outline" as const;
}

function statusVariant(status: RequisitionStatus) {
  if (status === "active" || status === "awarded") {
    return "default" as const;
  }

  if (status === "draft") {
    return "secondary" as const;
  }

  return "outline" as const;
}

function projectProgress(project: PortfolioProject) {
  return Math.round((project.activeBudget / project.totalBudget) * 100);
}

export function ProjectPortfolioPage() {
  return (
    <AppShell secondarySidebar>
      <div className="flex flex-col gap-4 p-4 lg:p-6">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <BriefcaseBusiness />
              <h1 className="text-2xl font-semibold tracking-normal">
                Project portfolio
              </h1>
            </div>
            <p className="max-w-3xl text-sm text-muted-foreground">
              Strategic project aggregation for budget, risk, and governance
              exposure. Execution still routes through requisitions and sourcing
              workspaces.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button asChild variant="outline" size="sm">
              <Link href="/requisitions">
                <ClipboardList data-icon="inline-start" />
                Requisitions
              </Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/requisitions/active">
                Open active RFQs
                <ArrowRight data-icon="inline-end" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <Card size="sm">
            <CardHeader>
              <CardTitle>Portfolio budget</CardTitle>
              <CardDescription>
                Total demand represented by linked requisitions.
              </CardDescription>
              <CardAction>
                <Badge variant="secondary">{linkedRequisitionCount} RFQs</Badge>
              </CardAction>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold tracking-normal">
                {currency.format(portfolioBudget)}
              </div>
            </CardContent>
            <CardFooter>
              <p className="text-xs text-muted-foreground">
                {currency.format(portfolioActiveBudget)} currently active.
              </p>
            </CardFooter>
          </Card>

          <Card size="sm">
            <CardHeader>
              <CardTitle>Health posture</CardTitle>
              <CardDescription>
                Strategic risk view across project groups.
              </CardDescription>
              <CardAction>
                <Badge
                  variant={
                    elevatedProjectCount > 0 ? "destructive" : "secondary"
                  }
                >
                  {elevatedProjectCount} elevated
                </Badge>
              </CardAction>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold tracking-normal">
                {portfolioProjects.length}
              </div>
            </CardContent>
            <CardFooter>
              <p className="text-xs text-muted-foreground">
                Projects with requisition-backed sourcing activity.
              </p>
            </CardFooter>
          </Card>

          <Card size="sm">
            <CardHeader>
              <CardTitle>Approval gate</CardTitle>
              <CardDescription>
                Governance pressure from sourcing workspaces.
              </CardDescription>
              <CardAction>
                <Badge variant="destructive">
                  {workspaceDerived.pendingApproval?.slaHoursRemaining ?? 0}h
                  SLA
                </Badge>
              </CardAction>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold tracking-normal">
                {workspaceDerived.pendingApproval?.approver ?? "Clear"}
              </div>
            </CardContent>
            <CardFooter>
              <p className="text-xs text-muted-foreground">
                {requisitionWorkspace.id} is at {requisitionWorkspace.stage}.
              </p>
            </CardFooter>
          </Card>

          <Card size="sm">
            <CardHeader>
              <CardTitle>Supplier depth</CardTitle>
              <CardDescription>
                Competition health for the active workspace package.
              </CardDescription>
              <CardAction>
                <Badge variant="secondary">
                  {workspaceDerived.averageOcrConfidence}% OCR
                </Badge>
              </CardAction>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-semibold tracking-normal">
                {workspaceDerived.participationRate}%
              </div>
            </CardContent>
            <CardFooter>
              <p className="text-xs text-muted-foreground">
                Vendor participation after shortlist and BAFO activity.
              </p>
            </CardFooter>
          </Card>
        </div>

        <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
          <div className="flex min-w-0 flex-col gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Project exposure by linked requisition</CardTitle>
                <CardDescription>
                  Projects are summarized here; sourcing operators continue work
                  from the requisition records.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Project</TableHead>
                      <TableHead>Manager</TableHead>
                      <TableHead className="text-right">RFQs</TableHead>
                      <TableHead className="text-right">Budget</TableHead>
                      <TableHead>Active exposure</TableHead>
                      <TableHead className="text-right">Risk</TableHead>
                      <TableHead>Next due</TableHead>
                      <TableHead className="text-right">Link</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {portfolioProjects.map((project) => (
                      <TableRow key={project.id}>
                        <TableCell>
                          <div className="font-medium">{project.name}</div>
                          <div className="text-xs text-muted-foreground">
                            {project.id}
                          </div>
                        </TableCell>
                        <TableCell>{project.manager}</TableCell>
                        <TableCell className="text-right">
                          {project.requisitions.length}
                        </TableCell>
                        <TableCell className="text-right">
                          {currency.format(project.totalBudget)}
                        </TableCell>
                        <TableCell>
                          <div className="flex min-w-32 flex-col gap-1">
                            <Progress value={projectProgress(project)} />
                            <span className="text-xs text-muted-foreground">
                              {currency.format(project.activeBudget)} active
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <Badge variant={healthVariant(project.health)}>
                            {project.averageRisk}
                          </Badge>
                        </TableCell>
                        <TableCell>{project.nextDueDate}</TableCell>
                        <TableCell className="text-right">
                          <Button asChild variant="ghost" size="xs">
                            <Link
                              href={`/requisitions/${project.requisitions[0]?.status ?? "active"}`}
                            >
                              RFQs
                              <ArrowRight data-icon="inline-end" />
                            </Link>
                          </Button>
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
                  <CardTitle>Sourcing milestones</CardTitle>
                  <CardDescription>
                    Stage signals pulled from requisition and workspace
                    activity.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  {sourcingMilestones.map((milestone) => (
                    <div
                      key={milestone.label}
                      className="grid grid-cols-[1.25rem_1fr] gap-3"
                    >
                      <GitBranch />
                      <div className="flex flex-col gap-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-medium">{milestone.label}</span>
                          <Badge variant="outline">{milestone.value}</Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {milestone.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Budget exposure</CardTitle>
                  <CardDescription>
                    Commercial pressure by portfolio and approval state.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-3">
                  {exposureBands.map((band) => (
                    <div
                      key={band.label}
                      className="flex items-start justify-between gap-4 border-b pb-3 last:border-b-0 last:pb-0"
                    >
                      <div className="flex min-w-0 flex-col gap-1">
                        <span className="font-medium">{band.label}</span>
                        <span className="text-xs text-muted-foreground">
                          {band.helper}
                        </span>
                      </div>
                      <span className="shrink-0 font-semibold">
                        {currency.format(band.value)}
                      </span>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Blockers and risk signals</CardTitle>
                <CardDescription>
                  Portfolio-level attention list derived from tasks, approvals,
                  and AI insights.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-3 lg:grid-cols-3">
                {mockTasks
                  .filter((task) => task.status === "blocked")
                  .map((task) => (
                    <div
                      key={task.id}
                      className="flex flex-col gap-2 border p-3"
                    >
                      <div className="flex items-center gap-2 font-medium">
                        <AlertTriangle />
                        Blocked task
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {task.title}
                      </p>
                      <Badge variant="destructive">
                        {task.relatedRequisitionId}
                      </Badge>
                    </div>
                  ))}
                {workspaceAiInsights.slice(0, 2).map((insight) => (
                  <div
                    key={insight.id}
                    className="flex flex-col gap-2 border p-3"
                  >
                    <div className="flex items-center gap-2 font-medium">
                      <ShieldAlert />
                      {insight.title}
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {insight.detail}
                    </p>
                    <Badge
                      variant={
                        insight.severity === "high"
                          ? "destructive"
                          : "secondary"
                      }
                    >
                      {insight.action}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <aside className="flex min-w-0 flex-col gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Project detail rail</CardTitle>
                <CardDescription>{selectedProject.name}</CardDescription>
                <CardAction>
                  <Badge variant={healthVariant(selectedProject.health)}>
                    {selectedProject.health}
                  </Badge>
                </CardAction>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="border p-3">
                    <div className="text-lg font-semibold">
                      {selectedProject.requisitions.length}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      linked RFQs
                    </div>
                  </div>
                  <div className="border p-3">
                    <div className="text-lg font-semibold">
                      {selectedProject.averageRisk}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      avg risk
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-muted-foreground">Owner</span>
                    <span className="font-medium">
                      {selectedProject.manager}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-muted-foreground">Budget</span>
                    <span className="font-medium">
                      {currency.format(selectedProject.totalBudget)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-muted-foreground">Next due</span>
                    <span className="font-medium">
                      {selectedProject.nextDueDate}
                    </span>
                  </div>
                </div>
                <Separator />
                <div className="flex flex-col gap-3">
                  {selectedProject.requisitions.map((requisition) => (
                    <div
                      key={requisition.id}
                      className="flex items-start justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <div className="font-medium">{requisition.id}</div>
                        <div className="truncate text-xs text-muted-foreground">
                          {requisition.title}
                        </div>
                      </div>
                      <Badge variant={statusVariant(requisition.status)}>
                        {requisition.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="justify-between gap-3">
                <Button asChild variant="outline" size="sm">
                  <Link href="/requisitions">
                    <ClipboardList data-icon="inline-start" />
                    All RFQs
                  </Link>
                </Button>
                <Button asChild size="sm">
                  <Link href="/requisitions/active">
                    Active
                    <ArrowRight data-icon="inline-end" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Governance clock</CardTitle>
                <CardDescription>
                  Latest sourcing workspace connected to portfolio risk.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <CalendarClock />
                  <span className="font-medium">
                    {requisitionWorkspace.slaHoursRemaining} hours remaining
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">
                  {requisitionWorkspace.title} is pending finance approval with
                  award downstream actions prepared.
                </p>
                <div className="flex items-center gap-2">
                  <CircleDollarSign />
                  <span>
                    {currency.format(workspaceDerived.awardValue)} award basis
                  </span>
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
      </div>
    </AppShell>
  );
}
