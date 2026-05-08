import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AiBrain03Icon,
  Alert02Icon,
  ArrowRight02Icon,
  CheckListIcon,
  File02Icon,
  InboxIcon,
  UserCircleIcon,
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
import { mockRequisitions, mockTasks, type Task } from "@/lib/mock-data";
import {
  requisitionWorkspace,
  workspaceAiInsights,
  workspaceApprovals,
  workspaceAwards,
  workspaceDerived,
  workspaceVendor,
} from "@/lib/requisition-workspace-mock";

type DuePressure = "due-now" | "next-48h" | "blocked" | "planned";
type TaskOwner = "Procurement" | "Engineering" | "Finance" | "AI Operations";

type ProcurementTask = Task & {
  owner: TaskOwner;
  pressure: DuePressure;
  requisitionTitle: string;
  requisitionHref: string;
  nextAction: string;
  source: "central-task" | "workspace-action" | "ai-recommendation";
};

type QueueGroup = {
  id: DuePressure;
  title: string;
  description: string;
  tasks: ProcurementTask[];
};

const currency = new Intl.NumberFormat("en-MY", {
  style: "currency",
  currency: "MYR",
  maximumFractionDigits: 0,
});

function requisitionFor(task: Task) {
  return mockRequisitions.find(
    (requisition) => requisition.id === task.relatedRequisitionId,
  );
}

const centralTasks: ProcurementTask[] = mockTasks.map((task, index) => {
  const requisition = requisitionFor(task);

  return {
    ...task,
    owner:
      index === 0 ? "Procurement" : index === 1 ? "Engineering" : "Finance",
    pressure:
      task.status === "blocked"
        ? "blocked"
        : task.dueDate === "2026-05-08"
          ? "due-now"
          : "next-48h",
    requisitionTitle: requisition?.title ?? requisitionWorkspace.title,
    requisitionHref: `/requisitions/${requisition?.status ?? "active"}`,
    nextAction:
      task.status === "blocked"
        ? "Resolve blocker with budget owner"
        : "Move task into review queue",
    source: "central-task",
  };
});

const awardActionTasks: ProcurementTask[] = (
  workspaceAwards[0]?.downstreamActions ?? []
).map((action, index) => ({
  id: `WQ-${index + 1}`,
  title: action,
  status: index === 0 ? "open" : "in-review",
  relatedRequisitionId: requisitionWorkspace.id,
  dueDate: index === 0 ? "2026-05-09" : "2026-05-10",
  owner: index === 0 ? "Procurement" : index === 1 ? "Finance" : "Engineering",
  pressure: index === 0 ? "next-48h" : "planned",
  requisitionTitle: requisitionWorkspace.title,
  requisitionHref: "/requisitions/active",
  nextAction:
    index === 0
      ? "Convert approved award into PO draft"
      : "Keep queued behind finance approval",
  source: "workspace-action",
}));

const aiActionTasks: ProcurementTask[] = workspaceAiInsights.map(
  (insight, index) => ({
    id: `AIQ-${index + 1}`,
    title: insight.action,
    status: insight.severity === "high" ? "open" : "in-review",
    relatedRequisitionId: requisitionWorkspace.id,
    dueDate: insight.severity === "high" ? "2026-05-08" : "2026-05-11",
    owner: "AI Operations",
    pressure: insight.severity === "high" ? "due-now" : "planned",
    requisitionTitle: requisitionWorkspace.title,
    requisitionHref: "/requisitions/active",
    nextAction: insight.detail,
    source: "ai-recommendation",
  }),
);

const procurementTasks = [
  ...centralTasks,
  ...awardActionTasks,
  ...aiActionTasks,
];
const focusedTask =
  procurementTasks.find((task) => task.pressure === "due-now") ??
  procurementTasks[0];
const recommendedVendor = workspaceDerived.recommendedVendor;
const pendingApproval = workspaceApprovals.find(
  (approval) => approval.state === "pending",
);

const queueGroups: QueueGroup[] = [
  {
    id: "due-now",
    title: "Due now",
    description: "Same-day work that can delay award or clarification flow.",
    tasks: procurementTasks.filter((task) => task.pressure === "due-now"),
  },
  {
    id: "blocked",
    title: "Blocked",
    description: "Tasks waiting on finance, budget, or technical resolution.",
    tasks: procurementTasks.filter((task) => task.pressure === "blocked"),
  },
  {
    id: "next-48h",
    title: "Next 48 hours",
    description: "Near-term actions tied to active RFQ execution.",
    tasks: procurementTasks.filter((task) => task.pressure === "next-48h"),
  },
  {
    id: "planned",
    title: "Planned",
    description: "Queued work after finance and award package decisions.",
    tasks: procurementTasks.filter((task) => task.pressure === "planned"),
  },
];

const taskKpis = [
  {
    id: "open",
    label: "Open work",
    value: procurementTasks
      .filter((task) => task.status === "open")
      .length.toString(),
    detail: `${procurementTasks.length} total operational tasks`,
    badge: "queue",
  },
  {
    id: "blocked",
    label: "Blocked",
    value: procurementTasks
      .filter(
        (task) => task.status === "blocked" || task.pressure === "blocked",
      )
      .length.toString(),
    detail: "Budget or approval dependency",
    badge: "attention",
  },
  {
    id: "ai-actions",
    label: "AI suggested actions",
    value: aiActionTasks.length.toString(),
    detail: "Derived from workspace insight records",
    badge: "assist",
  },
  {
    id: "award",
    label: "Award package",
    value: currency.format(workspaceDerived.awardValue),
    detail: recommendedVendor?.name ?? "Recommended supplier",
    badge: `${pendingApproval?.slaHoursRemaining ?? 0}h SLA`,
  },
] as const;

function statusVariant(
  status: ProcurementTask["status"],
  pressure: DuePressure,
) {
  if (
    status === "blocked" ||
    pressure === "blocked" ||
    pressure === "due-now"
  ) {
    return "destructive" as const;
  }

  if (status === "in-review") {
    return "secondary" as const;
  }

  return "default" as const;
}

function WorkQueue() {
  return (
    <div className="grid gap-3 xl:grid-cols-2">
      {queueGroups.map((group) => (
        <Card key={group.id} size="sm">
          <CardHeader>
            <CardTitle>{group.title}</CardTitle>
            <CardDescription>{group.description}</CardDescription>
            <CardAction>
              <Badge
                variant={
                  group.id === "due-now" || group.id === "blocked"
                    ? "destructive"
                    : "secondary"
                }
              >
                {group.tasks.length}
              </Badge>
            </CardAction>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            {group.tasks.map((task) => (
              <div key={task.id} className="border p-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium">
                      {task.title}
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span>{task.id}</span>
                      <span>{task.relatedRequisitionId}</span>
                      <span>due {task.dueDate}</span>
                    </div>
                  </div>
                  <Badge variant={statusVariant(task.status, task.pressure)}>
                    {task.status}
                  </Badge>
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <HugeiconsIcon icon={UserCircleIcon} strokeWidth={2} />
                    {task.owner}
                  </div>
                  <Button asChild variant="ghost" size="sm">
                    <Link href={task.requisitionHref}>
                      Open RFQ
                      <HugeiconsIcon
                        icon={ArrowRight02Icon}
                        strokeWidth={2}
                        data-icon="inline-end"
                      />
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function TaskDetailPanel() {
  const sourceLabel =
    focusedTask.source === "ai-recommendation"
      ? "AI recommendation"
      : focusedTask.source === "workspace-action"
        ? "Workspace action"
        : "Central task";

  return (
    <Card>
      <CardHeader>
        <CardTitle>Task detail</CardTitle>
        <CardDescription>
          Focused same-day action with requisition context.
        </CardDescription>
        <CardAction>
          <Badge
            variant={statusVariant(focusedTask.status, focusedTask.pressure)}
          >
            {focusedTask.pressure}
          </Badge>
        </CardAction>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div>
          <div className="text-sm font-medium">{focusedTask.title}</div>
          <div className="mt-1 text-xs text-muted-foreground">
            {sourceLabel} · owner {focusedTask.owner}
          </div>
        </div>
        <Separator />
        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-1">
          <div className="border p-3">
            <div className="text-xs text-muted-foreground">Requisition</div>
            <div className="mt-1 font-medium">
              {focusedTask.relatedRequisitionId}
            </div>
            <div className="text-xs text-muted-foreground">
              {focusedTask.requisitionTitle}
            </div>
          </div>
          <div className="border p-3">
            <div className="text-xs text-muted-foreground">
              Supplier context
            </div>
            <div className="mt-1 font-medium">{recommendedVendor?.name}</div>
            <div className="text-xs text-muted-foreground">
              {workspaceVendor(workspaceAwards[0]?.vendorId ?? "")?.category}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-3 text-xs">
            <span className="font-medium">Approval dependency</span>
            <span className="text-muted-foreground">
              {pendingApproval?.slaHoursRemaining}h remaining
            </span>
          </div>
          <Progress
            value={Math.round(
              ((pendingApproval?.slaHoursRemaining ?? 0) / 48) * 100,
            )}
          />
        </div>
        <div className="border p-3">
          <div className="flex items-center gap-2 text-xs font-medium">
            <HugeiconsIcon icon={AiBrain03Icon} strokeWidth={2} />
            AI suggested next action
          </div>
          <div className="mt-2 text-xs text-muted-foreground">
            {focusedTask.nextAction}
          </div>
        </div>
      </CardContent>
      <CardFooter className="flex flex-wrap gap-2">
        <Button>
          <HugeiconsIcon
            icon={CheckListIcon}
            strokeWidth={2}
            data-icon="inline-start"
          />
          Mark in progress
        </Button>
        <Button asChild variant="outline">
          <Link href={focusedTask.requisitionHref}>
            <HugeiconsIcon
              icon={File02Icon}
              strokeWidth={2}
              data-icon="inline-start"
            />
            Open requisition
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

export function ProcurementTaskBoard() {
  return (
    <AppShell>
      <div className="flex flex-col gap-4 p-4 lg:p-6">
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-semibold tracking-normal">
            Procurement task board
          </h1>
          <p className="text-sm text-muted-foreground">
            Operational work queue grouped by due pressure, requisition
            dependency, and AI-assisted next actions.
          </p>
        </div>

        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {taskKpis.map((kpi) => (
            <Card key={kpi.id} size="sm">
              <CardHeader>
                <CardTitle>{kpi.label}</CardTitle>
                <CardDescription>{kpi.detail}</CardDescription>
                <CardAction>
                  <Badge
                    variant={kpi.id === "blocked" ? "destructive" : "secondary"}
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

        <Card>
          <CardHeader>
            <CardTitle>Bulk action bar</CardTitle>
            <CardDescription>
              Operational controls for the visible work queue.
            </CardDescription>
            <CardAction>
              <Badge variant="secondary">
                {
                  procurementTasks.filter((task) => task.pressure === "due-now")
                    .length
                }{" "}
                due now
              </Badge>
            </CardAction>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Button variant="secondary">
              <HugeiconsIcon
                icon={InboxIcon}
                strokeWidth={2}
                data-icon="inline-start"
              />
              Assign due-now tasks
            </Button>
            <Button variant="outline">
              <HugeiconsIcon
                icon={Alert02Icon}
                strokeWidth={2}
                data-icon="inline-start"
              />
              Escalate blockers
            </Button>
            <Button variant="ghost">
              <HugeiconsIcon
                icon={AiBrain03Icon}
                strokeWidth={2}
                data-icon="inline-start"
              />
              Generate daily handoff
            </Button>
          </CardContent>
        </Card>

        <div className="grid gap-4 xl:grid-cols-[1fr_380px]">
          <WorkQueue />
          <TaskDetailPanel />
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Task ledger</CardTitle>
            <CardDescription>
              Flat operational view for audit and daily procurement standup.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Task</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>RFQ</TableHead>
                  <TableHead>Due</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {procurementTasks.map((task) => (
                  <TableRow key={task.id}>
                    <TableCell>
                      <div className="font-medium">{task.title}</div>
                      <div className="text-xs text-muted-foreground">
                        {task.source}
                      </div>
                    </TableCell>
                    <TableCell>{task.owner}</TableCell>
                    <TableCell>
                      <Button asChild variant="link" className="h-auto p-0">
                        <Link href={task.requisitionHref}>
                          {task.relatedRequisitionId}
                        </Link>
                      </Button>
                    </TableCell>
                    <TableCell>{task.dueDate}</TableCell>
                    <TableCell>
                      <Badge
                        variant={statusVariant(task.status, task.pressure)}
                      >
                        {task.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
