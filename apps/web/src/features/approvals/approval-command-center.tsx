import { HugeiconsIcon } from "@hugeicons/react";
import {
  Agreement03Icon,
  AiBrain03Icon,
  Alert02Icon,
  ArrowRight02Icon,
  CheckListIcon,
  File02Icon,
  UserCircleIcon,
  ValidationApprovalIcon,
} from "@hugeicons/core-free-icons";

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
import { mockApprovals, mockRequisitions } from "@/lib/mock-data";
import {
  requisitionWorkspace,
  workspaceActivities,
  workspaceApprovals,
  workspaceAwards,
  workspaceDerived,
  type WorkspaceApprovalStep,
} from "@/lib/requisition-workspace-mock";

const currency = new Intl.NumberFormat("en-MY", {
  style: "currency",
  currency: "MYR",
  maximumFractionDigits: 0,
});

type WorkflowLane = {
  id: string;
  title: string;
  description: string;
  approvals: WorkspaceApprovalStep[];
};

type Escalation = {
  id: string;
  owner: string;
  severity: "high" | "medium";
  message: string;
  due: string;
};

const pendingFinanceApproval = workspaceDerived.pendingApproval;
const pendingApprovalRequisition = mockRequisitions.find(
  (item) => item.id === requisitionWorkspace.id,
);
const recommendedVendor = workspaceDerived.recommendedVendor;
const approvalHistory = workspaceActivities.filter(
  (activity) => activity.kind === "approval" || activity.kind === "ai",
);
const delegatedApprovals = workspaceApprovals.filter(
  (approval) => approval.state === "delegated",
);

const workflowLanes: WorkflowLane[] = [
  {
    id: "completed",
    title: "Completed gates",
    description: "Validated package approvals already recorded.",
    approvals: workspaceApprovals.filter(
      (approval) => approval.state === "approved",
    ),
  },
  {
    id: "active",
    title: "Active finance gate",
    description: "Commercial control before award release.",
    approvals: workspaceApprovals.filter(
      (approval) => approval.state === "pending",
    ),
  },
  {
    id: "next",
    title: "Next authority",
    description: "Queued once finance approves the package.",
    approvals: workspaceApprovals.filter(
      (approval) => approval.state === "delegated",
    ),
  },
];

const escalations: Escalation[] = [
  {
    id: "esc-finance",
    owner: pendingFinanceApproval?.approver ?? "Finance Controller",
    severity: "high",
    message: "Finance SLA controls the award release for RFQ-1004.",
    due: `${pendingFinanceApproval?.slaHoursRemaining ?? requisitionWorkspace.slaHoursRemaining}h remaining`,
  },
  {
    id: "esc-director",
    owner: delegatedApprovals[0]?.delegatedTo ?? "Delegated approver",
    severity: "medium",
    message:
      "Plant Director approval is delegated and waiting on the finance gate.",
    due: `${delegatedApprovals[0]?.slaHoursRemaining ?? 36}h remaining`,
  },
];

const kpis = [
  {
    id: "pending",
    label: "Pending approvals",
    value: workspaceApprovals
      .filter((approval) => approval.state === "pending")
      .length.toString(),
    detail: `${mockApprovals.length} approval records in central mock data`,
    badge: "finance gate",
    tone: "destructive",
  },
  {
    id: "sla",
    label: "SLA remaining",
    value: `${pendingFinanceApproval?.slaHoursRemaining ?? requisitionWorkspace.slaHoursRemaining}h`,
    detail: "Finance controller decision window",
    badge: "critical",
    tone: "destructive",
  },
  {
    id: "award",
    label: "Award value",
    value: currency.format(workspaceDerived.awardValue),
    detail: `${currency.format(workspaceDerived.savingsAchieved)} negotiated saving`,
    badge: recommendedVendor?.name ?? "recommended",
    tone: "default",
  },
  {
    id: "delegated",
    label: "Delegated approvals",
    value: delegatedApprovals.length.toString(),
    detail: delegatedApprovals[0]?.delegatedTo
      ? `Next action delegated to ${delegatedApprovals[0].delegatedTo}`
      : "No delegation risk",
    badge: "coverage",
    tone: "secondary",
  },
] as const;

function approvalVariant(state: WorkspaceApprovalStep["state"]) {
  if (state === "approved") {
    return "default" as const;
  }

  if (state === "pending" || state === "rejected") {
    return "destructive" as const;
  }

  return "secondary" as const;
}

function KpiCards() {
  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      {kpis.map((kpi) => (
        <Card key={kpi.id} size="sm">
          <CardHeader>
            <CardTitle>{kpi.label}</CardTitle>
            <CardDescription>{kpi.detail}</CardDescription>
            <CardAction>
              <Badge
                variant={
                  kpi.tone === "destructive" ? "destructive" : "secondary"
                }
              >
                {kpi.badge}
              </Badge>
            </CardAction>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-semibold tracking-normal">
              {kpi.value}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function FinanceApprovalPanel() {
  const award = workspaceAwards[0];
  const slaValue = Math.max(
    0,
    Math.min(
      100,
      Math.round(((pendingFinanceApproval?.slaHoursRemaining ?? 0) / 48) * 100),
    ),
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pending finance approval</CardTitle>
        <CardDescription>
          {requisitionWorkspace.number} · {requisitionWorkspace.title}
        </CardDescription>
        <CardAction>
          <Badge variant="destructive">{requisitionWorkspace.stage}</Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="grid gap-3 md:grid-cols-3">
          <div className="border p-3">
            <div className="text-xs text-muted-foreground">Approver</div>
            <div className="mt-1 font-medium">
              {pendingFinanceApproval?.approver}
            </div>
            <div className="text-xs text-muted-foreground">
              {pendingFinanceApproval?.label}
            </div>
          </div>
          <div className="border p-3">
            <div className="text-xs text-muted-foreground">
              Recommended supplier
            </div>
            <div className="mt-1 font-medium">{recommendedVendor?.name}</div>
            <div className="text-xs text-muted-foreground">
              {currency.format(award?.value ?? 0)} award package
            </div>
          </div>
          <div className="border p-3">
            <div className="text-xs text-muted-foreground">Budget owner</div>
            <div className="mt-1 font-medium">
              {pendingApprovalRequisition?.owner ?? requisitionWorkspace.owner}
            </div>
            <div className="text-xs text-muted-foreground">
              {currency.format(
                pendingApprovalRequisition?.budget ??
                  requisitionWorkspace.spendEstimate,
              )}{" "}
              source record
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-3 text-xs">
            <span className="font-medium">Finance SLA timer</span>
            <span className="text-muted-foreground">
              {pendingFinanceApproval?.slaHoursRemaining} hours remaining
            </span>
          </div>
          <Progress value={slaValue} />
        </div>
      </CardContent>
      <CardFooter className="flex flex-wrap gap-2">
        <Button>
          <HugeiconsIcon
            icon={ValidationApprovalIcon}
            strokeWidth={2}
            data-icon="inline-start"
          />
          Approve package
        </Button>
        <Button variant="outline">
          <HugeiconsIcon
            icon={File02Icon}
            strokeWidth={2}
            data-icon="inline-start"
          />
          Open memo
        </Button>
        <Button variant="ghost">
          <HugeiconsIcon
            icon={ArrowRight02Icon}
            strokeWidth={2}
            data-icon="inline-end"
          />
          Return for clarification
        </Button>
      </CardFooter>
    </Card>
  );
}

function WorkflowLanes() {
  return (
    <div className="grid gap-3 lg:grid-cols-3">
      {workflowLanes.map((lane) => (
        <Card key={lane.id} size="sm">
          <CardHeader>
            <CardTitle>{lane.title}</CardTitle>
            <CardDescription>{lane.description}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {lane.approvals.map((approval) => (
              <div key={approval.id} className="border p-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium">
                      {approval.label}
                    </div>
                    <div className="truncate text-xs text-muted-foreground">
                      {approval.approver}
                    </div>
                  </div>
                  <Badge variant={approvalVariant(approval.state)}>
                    {approval.state}
                  </Badge>
                </div>
                <div className="mt-3 text-xs text-muted-foreground">
                  {approval.delegatedTo
                    ? `Delegated to ${approval.delegatedTo}`
                    : approval.history[0]}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export function ApprovalCommandCenter() {
  return (
    <AppShell>
      <div className="flex flex-col gap-4 p-4 lg:p-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-normal">
            Approval command center
          </h1>
          <p className="text-sm text-muted-foreground">
            Finance approvals, delegated authority, and escalation pressure
            across active procurement packages.
          </p>
        </div>

        <KpiCards />
        <FinanceApprovalPanel />
        <WorkflowLanes />

        <div className="grid gap-4 xl:grid-cols-[1fr_360px]">
          <Card>
            <CardHeader>
              <CardTitle>Approval history</CardTitle>
              <CardDescription>
                Audit-ready events from the requisition workspace activity
                stream.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Time</TableHead>
                    <TableHead>Actor</TableHead>
                    <TableHead>Event</TableHead>
                    <TableHead>Detail</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {approvalHistory.map((activity) => (
                    <TableRow key={activity.id}>
                      <TableCell className="whitespace-nowrap">
                        {activity.timestamp}
                      </TableCell>
                      <TableCell>{activity.actor}</TableCell>
                      <TableCell>
                        <div className="font-medium">{activity.title}</div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {activity.detail}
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
                <CardTitle>Escalations</CardTitle>
                <CardDescription>
                  SLA and authority items requiring monitoring.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                {escalations.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start gap-3 border p-3"
                  >
                    <HugeiconsIcon
                      icon={
                        item.severity === "high" ? Alert02Icon : UserCircleIcon
                      }
                      strokeWidth={2}
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <div className="font-medium">{item.owner}</div>
                        <Badge
                          variant={
                            item.severity === "high"
                              ? "destructive"
                              : "secondary"
                          }
                        >
                          {item.due}
                        </Badge>
                      </div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        {item.message}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Delegated approvals</CardTitle>
                <CardDescription>
                  Authority coverage for approvers outside the office.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                {delegatedApprovals.map((approval) => (
                  <div
                    key={approval.id}
                    className="flex flex-col gap-2 border p-3"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="font-medium">{approval.approver}</div>
                      <Badge variant="secondary">{approval.state}</Badge>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Delegate: {approval.delegatedTo}
                    </div>
                    <Separator />
                    <div className="text-xs text-muted-foreground">
                      {approval.history.join(" · ")}
                    </div>
                  </div>
                ))}
              </CardContent>
              <CardFooter className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm">
                  <HugeiconsIcon
                    icon={Agreement03Icon}
                    strokeWidth={2}
                    data-icon="inline-start"
                  />
                  Reassign delegate
                </Button>
                <Button variant="ghost" size="sm">
                  <HugeiconsIcon
                    icon={AiBrain03Icon}
                    strokeWidth={2}
                    data-icon="inline-start"
                  />
                  Draft summary
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Action queue</CardTitle>
                <CardDescription>
                  Controller-facing approvals available now.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-2">
                <Button className="justify-start" variant="secondary">
                  <HugeiconsIcon
                    icon={CheckListIcon}
                    strokeWidth={2}
                    data-icon="inline-start"
                  />
                  Review commercial recommendation
                </Button>
                <Button className="justify-start" variant="outline">
                  <HugeiconsIcon
                    icon={File02Icon}
                    strokeWidth={2}
                    data-icon="inline-start"
                  />
                  Attach finance memo
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
