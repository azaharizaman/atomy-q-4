"use client";

import * as React from "react";
import {
  AlertTriangle,
  Award,
  Bot,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock3,
  FileSearch,
  FileText,
  GitCompare,
  Handshake,
  History,
  Inbox,
  MessageSquare,
  PackageCheck,
  Send,
  Sparkles,
  Target,
  Upload,
  Users,
} from "lucide-react";

import { AppShell } from "@/components/layout/app-shell";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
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
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import {
  requisitionWorkspace,
  workspaceActivities,
  workspaceAiInsights,
  workspaceApprovals,
  workspaceAwards,
  workspaceComparisonRuns,
  workspaceDerived,
  workspaceDocuments,
  workspaceLineItems,
  workspaceNegotiations,
  workspaceQuotation,
  workspaceQuotations,
  workspaceRfqRounds,
  workspaceVendor,
  workspaceVendors,
  type ActivityKind,
  type ProcessingState,
} from "@/lib/requisition-workspace-mock";
import { cn } from "@/lib/utils";

const currency = new Intl.NumberFormat("en-MY", {
  style: "currency",
  currency: "MYR",
  maximumFractionDigits: 0,
});

const workspaceTabs = [
  { value: "overview", label: "Overview", icon: Target },
  { value: "scope", label: "Items / Scope", icon: PackageCheck },
  { value: "ai", label: "AI Processing", icon: Bot },
  { value: "rfqs", label: "RFQs", icon: Send },
  { value: "quotations", label: "Quotations", icon: Inbox },
  { value: "comparisons", label: "Comparisons", icon: GitCompare },
  { value: "negotiations", label: "Negotiations", icon: Handshake },
  { value: "approvals", label: "Approvals", icon: ClipboardCheck },
  { value: "awards", label: "Awards", icon: Award },
  { value: "documents", label: "Documents", icon: FileText },
  { value: "activity", label: "Activity Timeline", icon: History },
];

function stateVariant(state: string) {
  if (
    ["complete", "approved", "recommended", "awarded", "closed"].includes(state)
  ) {
    return "default" as const;
  }

  if (
    ["pending", "review", "normalizing", "negotiating", "live"].includes(state)
  ) {
    return "secondary" as const;
  }

  if (["high", "rejected", "declined"].includes(state)) {
    return "destructive" as const;
  }

  return "outline" as const;
}

function ProcessingBadge({ state }: { state: ProcessingState | string }) {
  return <Badge variant={stateVariant(state)}>{state}</Badge>;
}

function MetricCard({
  title,
  value,
  action,
  description,
  footer,
}: {
  title: string;
  value: string | number;
  action: string;
  description: string;
  footer: string;
}) {
  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
        <CardAction>
          <Badge variant="secondary">{action}</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="truncate text-xl font-semibold tracking-normal">
          {value}
        </div>
      </CardContent>
      <CardFooter>
        <p className="text-xs text-muted-foreground">{footer}</p>
      </CardFooter>
    </Card>
  );
}

function WorkspaceCommandBar({
  aiPanelOpen,
  onOpenAiPanel,
}: {
  aiPanelOpen: boolean;
  onOpenAiPanel: () => void;
}) {
  return (
    <div className="sticky top-0 z-20 border-b bg-background">
      <div className="flex flex-col gap-3 px-4 py-3 lg:px-6">
        <div className="flex min-w-0 flex-col gap-3 xl:flex-row xl:items-start xl:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="min-w-0 text-xl font-semibold tracking-normal">
                {requisitionWorkspace.title}
              </h1>
              <Badge>{requisitionWorkspace.status}</Badge>
              <Badge variant="destructive">
                risk {requisitionWorkspace.risk}
              </Badge>
            </div>
            <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
              <span>{requisitionWorkspace.number}</span>
              <span>{requisitionWorkspace.linkedProject}</span>
              <span>Owner {requisitionWorkspace.owner}</span>
              <span>
                {currency.format(requisitionWorkspace.spendEstimate)} estimate
              </span>
              <span>{requisitionWorkspace.stage}</span>
              <span>{requisitionWorkspace.slaHoursRemaining}h SLA</span>
            </div>
          </div>
          <div className="flex max-w-full items-center gap-2 overflow-x-auto pb-1 xl:flex-wrap xl:justify-end xl:overflow-visible xl:pb-0">
            <Button size="sm">
              <Send data-icon="inline-start" />
              Create RFQ
            </Button>
            <Button size="sm" variant="outline">
              <GitCompare data-icon="inline-start" />
              Launch comparison
            </Button>
            <Button size="sm" variant="outline">
              <ClipboardCheck data-icon="inline-start" />
              Request approval
            </Button>
            <Button size="sm" variant="outline">
              <Users data-icon="inline-start" />
              Invite vendors
            </Button>
            <Button size="sm" variant="outline">
              <Handshake data-icon="inline-start" />
              Start negotiation
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={onOpenAiPanel}
              aria-pressed={aiPanelOpen}
            >
              <Sparkles data-icon="inline-start" />
              Generate AI summary
            </Button>
          </div>
        </div>
        <div className="grid gap-2 text-xs md:grid-cols-2 2xl:grid-cols-4">
          <div className="border p-2">
            <div className="text-muted-foreground">Current stage</div>
            <div className="font-medium">{requisitionWorkspace.stage}</div>
          </div>
          <div className="border p-2">
            <div className="text-muted-foreground">Vendor participation</div>
            <div className="font-medium">
              {workspaceDerived.participationRate}% of{" "}
              {workspaceDerived.invitedVendorCount} invited
            </div>
          </div>
          <div className="border p-2">
            <div className="text-muted-foreground">Processing</div>
            <div className="font-medium">
              {workspaceDerived.processingQuotationCount} quotations need review
            </div>
          </div>
          <div className="border p-2">
            <div className="text-muted-foreground">Recommendation</div>
            <div className="font-medium">
              {workspaceDerived.recommendedVendor?.name}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ContextNav({
  activeTab,
  onTabChange,
}: {
  activeTab: string;
  onTabChange: (tab: string) => void;
}) {
  return (
    <aside className="hidden w-52 shrink-0 border-r bg-muted/20 lg:block">
      <div className="sticky top-[154px] flex h-[calc(100svh-154px)] flex-col">
        <div className="border-b p-3">
          <div className="text-sm font-medium">Case file</div>
          <div className="text-xs text-muted-foreground">
            {requisitionWorkspace.number}
          </div>
        </div>
        <ScrollArea className="flex-1">
          <nav className="flex flex-col gap-1 p-2">
            {workspaceTabs.map((tab) => {
              const Icon = tab.icon;

              return (
                <Button
                  key={tab.value}
                  variant={activeTab === tab.value ? "secondary" : "ghost"}
                  size="sm"
                  className="justify-start"
                  onClick={() => onTabChange(tab.value)}
                >
                  <Icon data-icon="inline-start" />
                  {tab.label}
                </Button>
              );
            })}
          </nav>
        </ScrollArea>
      </div>
    </aside>
  );
}

function AiPanel({ className }: { className?: string }) {
  return (
    <aside className={cn("flex flex-col border-l bg-muted/10", className)}>
      <div className="border-b p-3">
        <div className="flex items-center gap-2">
          <Sparkles />
          <div className="font-medium">AI Procurement Co-pilot</div>
        </div>
        <div className="mt-1 text-xs text-muted-foreground">
          Context-aware analysis for this requisition.
        </div>
      </div>
      <ScrollArea className="flex-1">
        <div className="flex flex-col gap-3 p-3">
          <Card size="sm">
            <CardHeader>
              <CardTitle>Procurement health</CardTitle>
              <CardDescription>
                Finance approval is the only critical gate.
              </CardDescription>
              <CardAction>
                <Badge variant="destructive">high</Badge>
              </CardAction>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              <Progress value={74} />
              <div className="text-xs text-muted-foreground">
                74% ready for award release.
              </div>
            </CardContent>
          </Card>
          {workspaceAiInsights.map((insight) => (
            <Alert
              key={insight.id}
              variant={insight.severity === "high" ? "destructive" : "default"}
            >
              <AlertTriangle />
              <AlertTitle>{insight.title}</AlertTitle>
              <AlertDescription>{insight.detail}</AlertDescription>
              <Button size="sm" variant="outline" className="mt-2 w-fit">
                {insight.action}
              </Button>
            </Alert>
          ))}
          <Card size="sm">
            <CardHeader>
              <CardTitle>Ask AI</CardTitle>
              <CardDescription>
                Prompts stay scoped to this procurement case file.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              {[
                "Generate executive summary",
                "Explain why Prima ranked highest",
                "Detect procurement risks",
                "Draft finance approval brief",
              ].map((prompt) => (
                <Button
                  key={prompt}
                  variant="outline"
                  size="sm"
                  className="justify-start"
                >
                  <MessageSquare data-icon="inline-start" />
                  {prompt}
                </Button>
              ))}
              <Textarea placeholder="Ask about this requisition..." />
            </CardContent>
          </Card>
        </div>
      </ScrollArea>
    </aside>
  );
}

function TimelineList({
  compact = false,
  kinds,
}: {
  compact?: boolean;
  kinds?: ActivityKind[];
}) {
  const activities = kinds
    ? workspaceActivities.filter((activity) => kinds.includes(activity.kind))
    : workspaceActivities;

  return (
    <div className="flex flex-col">
      {activities.map((activity) => (
        <div
          key={activity.id}
          className="grid grid-cols-[84px_1fr] gap-3 border-b py-3 last:border-b-0"
        >
          <div className="text-xs text-muted-foreground">
            {activity.timestamp.split(" ")[1]}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary">{activity.kind}</Badge>
              <div className="font-medium">{activity.title}</div>
            </div>
            <div className="mt-1 text-xs text-muted-foreground">
              {activity.actor} - {activity.detail}
            </div>
            {!compact ? (
              <div className="mt-1 text-xs text-muted-foreground">
                {activity.timestamp}
              </div>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}

function OverviewTab() {
  const pendingApproval = workspaceDerived.pendingApproval;

  return (
    <div className="grid gap-4 2xl:grid-cols-[1fr_360px]">
      <div className="flex flex-col gap-4">
        <div className="grid gap-3 md:grid-cols-2 2xl:grid-cols-4">
          <MetricCard
            title="Invited vendors"
            value={workspaceDerived.invitedVendorCount}
            action={`${workspaceDerived.participationRate}%`}
            description="RFQ participation"
            footer={`${workspaceDerived.submittedQuotationCount} quotations received.`}
          />
          <MetricCard
            title="Quotations processing"
            value={workspaceDerived.processingQuotationCount}
            action="review"
            description="OCR and normalization queue"
            footer={`${workspaceDerived.averageOcrConfidence}% average OCR confidence.`}
          />
          <MetricCard
            title="Recommended award"
            value={currency.format(workspaceDerived.awardValue)}
            action="BAFO"
            description={
              workspaceDerived.recommendedVendor?.name ?? "No vendor"
            }
            footer={`${currency.format(workspaceDerived.savingsAchieved)} negotiated saving.`}
          />
          <MetricCard
            title="Approval state"
            value={pendingApproval?.label ?? "Clear"}
            action={`${pendingApproval?.slaHoursRemaining ?? 0}h`}
            description={pendingApproval?.approver ?? "No pending approver"}
            footer="Finance approval gates award release."
          />
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Procurement progress</CardTitle>
            <CardDescription>
              Linear procurement case flow from scope to award.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-2 md:grid-cols-3 2xl:grid-cols-6">
              {[
                "Scope locked",
                "RFQ issued",
                "Quotations received",
                "AI compared",
                "Approval pending",
                "Award draft",
              ].map((step, index) => (
                <div key={step} className="border p-3">
                  <div className="flex items-center gap-2">
                    {index < 4 ? <CheckCircle2 /> : <Clock3 />}
                    <div className="font-medium">{step}</div>
                  </div>
                  <Progress
                    value={index < 4 ? 100 : index === 4 ? 60 : 25}
                    className="mt-3"
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Recent activity</CardTitle>
            <CardDescription>
              Latest operational and AI-generated events.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <TimelineList compact />
          </CardContent>
        </Card>
      </div>
      <div className="flex flex-col gap-4">
        <Card>
          <CardHeader>
            <CardTitle>Vendor response summary</CardTitle>
            <CardDescription>
              Participation and current vendor posture.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {workspaceVendors.map((vendor) => (
              <div
                key={vendor.id}
                className="flex items-center justify-between gap-3 border-b pb-2 last:border-b-0 last:pb-0"
              >
                <div>
                  <div className="font-medium">{vendor.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {vendor.category}
                  </div>
                </div>
                <Badge variant={stateVariant(vendor.status)}>
                  {vendor.status}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Pending tasks</CardTitle>
            <CardDescription>
              Actionable blockers inside this requisition.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            <Alert variant="destructive">
              <AlertTriangle />
              <AlertTitle>
                Finance approval due in {pendingApproval?.slaHoursRemaining}h
              </AlertTitle>
              <AlertDescription>
                {pendingApproval?.approver} must approve before award release.
              </AlertDescription>
            </Alert>
            <Alert>
              <FileSearch />
              <AlertTitle>Review Northstar ambiguity</AlertTitle>
              <AlertDescription>
                Warranty and bypass exclusions remain unresolved in QT-003.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function ScopeTab() {
  return (
    <div className="grid gap-4 2xl:grid-cols-[1fr_360px]">
      <Card>
        <CardHeader>
          <CardTitle>Structured procurement scope</CardTitle>
          <CardDescription>
            Editable line items with AI normalization and duplicate detection
            indicators.
          </CardDescription>
          <CardAction>
            <Button size="sm" variant="outline">
              Edit scope
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead>Specification</TableHead>
                <TableHead>Qty</TableHead>
                <TableHead>Delivery</TableHead>
                <TableHead>AI</TableHead>
                <TableHead>Duplicate</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {workspaceLineItems.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <div className="font-medium">{item.description}</div>
                    <div className="text-xs text-muted-foreground">
                      {item.id}
                    </div>
                  </TableCell>
                  <TableCell className="max-w-72">
                    {item.specification}
                  </TableCell>
                  <TableCell>
                    {item.quantity} {item.unit}
                  </TableCell>
                  <TableCell>{item.deliveryRequirement}</TableCell>
                  <TableCell>
                    <ProcessingBadge
                      state={item.normalized ? "complete" : "review"}
                    />
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        item.duplicateRisk === "none"
                          ? "secondary"
                          : "destructive"
                      }
                    >
                      {item.duplicateRisk}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Scope notes</CardTitle>
          <CardDescription>Procurement case file requirements.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <Textarea defaultValue="Maintain staged delivery by floor. Award must explicitly include temporary power bypass and weekend commissioning support." />
          <div className="flex flex-col gap-2">
            {workspaceDocuments
              .filter(
                (document) =>
                  document.category === "Scope" ||
                  document.category === "Technical",
              )
              .map((document) => (
                <div key={document.id} className="border p-2">
                  <div className="font-medium">{document.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {document.aiTags.join(", ")}
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function AiProcessingTab() {
  return (
    <div className="grid gap-4 2xl:grid-cols-[360px_1fr_320px]">
      <Card>
        <CardHeader>
          <CardTitle>Original document preview</CardTitle>
          <CardDescription>
            OCR source for the active quotation package.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-[520px] flex-col gap-3 border bg-muted/30 p-4">
            <div className="flex items-center gap-2 font-medium">
              <FileText /> Prima Industrial quotation rev2.pdf
            </div>
            {[
              "Main LV switchboard upgrade - MYR 428,000",
              "Cable tray and containment - MYR 246,000",
              "Transformer room earthing package - MYR 188,000",
              "Testing and commissioning - included",
              "Temporary power bypass - capped at 10 days",
            ].map((line) => (
              <div key={line} className="border bg-background p-2 text-xs">
                {line}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Structured extraction</CardTitle>
          <CardDescription>
            Normalized fields, confidence scores, and extracted entities.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="grid gap-3 md:grid-cols-3">
            <MetricCard
              title="OCR confidence"
              value={`${workspaceDerived.averageOcrConfidence}%`}
              action="avg"
              description="Across quotation documents"
              footer="Lowest document requires reviewer check."
            />
            <MetricCard
              title="Extracted total"
              value={currency.format(workspaceQuotations[0].extractedTotal)}
              action="rev2"
              description="Recommended vendor quotation"
              footer="Matches normalized comparison matrix."
            />
            <MetricCard
              title="Benchmark delta"
              value="-4.8%"
              action="favorable"
              description="Against internal electrical package benchmark"
              footer="Driven by switchboard package discount."
            />
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Entity</TableHead>
                <TableHead>Extracted value</TableHead>
                <TableHead>Confidence</TableHead>
                <TableHead>Classification</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[
                [
                  "Vendor",
                  "Prima Industrial Services",
                  "99%",
                  "Approved supplier",
                ],
                [
                  "Commercial total",
                  currency.format(1184000),
                  "96%",
                  "Capex service",
                ],
                ["Delivery", "45 days", "92%", "Schedule commitment"],
                ["Warranty", "24 months", "89%", "Commercial term"],
              ].map(([entity, value, confidence, classification]) => (
                <TableRow key={entity}>
                  <TableCell className="font-medium">{entity}</TableCell>
                  <TableCell>{value}</TableCell>
                  <TableCell>{confidence}</TableCell>
                  <TableCell>{classification}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>AI ambiguity queue</CardTitle>
          <CardDescription>Warnings and audit logs.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <Alert variant="destructive">
            <AlertTriangle />
            <AlertTitle>Temporary bypass duration</AlertTitle>
            <AlertDescription>
              Two vendors price bypass differently. Award condition should cap
              exposure.
            </AlertDescription>
          </Alert>
          {workspaceActivities
            .filter((activity) => activity.kind === "ai")
            .map((activity) => (
              <div key={activity.id} className="border p-2">
                <div className="font-medium">{activity.title}</div>
                <div className="text-xs text-muted-foreground">
                  {activity.detail}
                </div>
              </div>
            ))}
        </CardContent>
      </Card>
    </div>
  );
}

function RfqsTab() {
  return (
    <div className="flex flex-col gap-4">
      {workspaceRfqRounds.map((round) => (
        <Card key={round.id}>
          <CardHeader>
            <CardTitle>{round.label}</CardTitle>
            <CardDescription>
              {round.invitedVendorIds.length} invited vendors, due{" "}
              {round.dueDate}
            </CardDescription>
            <CardAction>
              <Badge variant={stateVariant(round.status)}>{round.status}</Badge>
            </CardAction>
          </CardHeader>
          <CardContent className="grid gap-4 lg:grid-cols-[1fr_320px]">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Vendor</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Compliance</TableHead>
                  <TableHead>Response</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {round.invitedVendorIds.map((vendorId) => {
                  const vendor = workspaceVendor(vendorId);

                  return (
                    <TableRow key={vendorId}>
                      <TableCell className="font-medium">
                        {vendor?.name}
                      </TableCell>
                      <TableCell>
                        <Badge variant={stateVariant(vendor?.status ?? "")}>
                          {vendor?.status}
                        </Badge>
                      </TableCell>
                      <TableCell>{vendor?.complianceRating}</TableCell>
                      <TableCell>
                        {vendor?.responseTimeHours
                          ? `${vendor.responseTimeHours}h`
                          : "pending"}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
            <div className="flex flex-col gap-2">
              <div className="font-medium">Revision history</div>
              {round.revisionHistory.map((event) => (
                <div key={event} className="border p-2 text-xs">
                  {event}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function QuotationsTab() {
  return (
    <div className="grid gap-4 2xl:grid-cols-[1fr_360px]">
      <Card>
        <CardHeader>
          <CardTitle>Quotation intake</CardTitle>
          <CardDescription>
            {workspaceQuotations.length} submitted quotations,{" "}
            {workspaceDerived.processingQuotationCount} still processing.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Quotation</TableHead>
                <TableHead>Vendor</TableHead>
                <TableHead>Pipeline</TableHead>
                <TableHead>Completeness</TableHead>
                <TableHead>Deviations</TableHead>
                <TableHead className="text-right">Extracted total</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {workspaceQuotations.map((quotation) => (
                <TableRow key={quotation.id}>
                  <TableCell>
                    <div className="font-medium">{quotation.id}</div>
                    <div className="text-xs text-muted-foreground">
                      {quotation.revision} - {quotation.submittedAt}
                    </div>
                  </TableCell>
                  <TableCell>
                    {workspaceVendor(quotation.vendorId)?.name}
                  </TableCell>
                  <TableCell>
                    <ProcessingBadge state={quotation.state} />
                  </TableCell>
                  <TableCell>{quotation.completeness}%</TableCell>
                  <TableCell>{quotation.complianceDeviationCount}</TableCell>
                  <TableCell className="text-right">
                    {currency.format(quotation.extractedTotal)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <div className="flex flex-col gap-3">
        {workspaceQuotations.slice(0, 3).map((quotation) => (
          <Card key={quotation.id} size="sm">
            <CardHeader>
              <CardTitle>{workspaceVendor(quotation.vendorId)?.name}</CardTitle>
              <CardDescription>
                {quotation.revision} quotation card
              </CardDescription>
              <CardAction>
                <ProcessingBadge state={quotation.state} />
              </CardAction>
            </CardHeader>
            <CardContent className="flex flex-col gap-2">
              <div className="text-xl font-semibold">
                {currency.format(quotation.extractedTotal)}
              </div>
              <Progress value={quotation.completeness} />
              <div className="text-xs text-muted-foreground">
                {quotation.deviations.length
                  ? quotation.deviations.join("; ")
                  : "No compliance deviations."}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

function ComparisonsTab() {
  const run = workspaceDerived.latestComparisonRun;

  return (
    <div className="grid gap-4 2xl:grid-cols-[1fr_380px]">
      <Card>
        <CardHeader>
          <CardTitle>Normalized comparison matrix</CardTitle>
          <CardDescription>
            {run.label} recommends {workspaceDerived.recommendedVendor?.name}.
          </CardDescription>
          <CardAction>
            <Badge>weighted</Badge>
          </CardAction>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vendor</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead>Technical</TableHead>
                <TableHead>Commercial</TableHead>
                <TableHead>Weighted</TableHead>
                <TableHead>Deviation highlights</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {run.quotationIds.map((quotationId) => {
                const quotation = workspaceQuotation(quotationId);
                const vendor = quotation
                  ? workspaceVendor(quotation.vendorId)
                  : undefined;

                return quotation ? (
                  <TableRow key={quotation.id}>
                    <TableCell>
                      <div className="font-medium">{vendor?.name}</div>
                      {vendor?.id === run.recommendedVendorId ? (
                        <Badge>AI recommended</Badge>
                      ) : null}
                    </TableCell>
                    <TableCell className="text-right">
                      {currency.format(quotation.extractedTotal)}
                    </TableCell>
                    <TableCell>{quotation.technicalScore}</TableCell>
                    <TableCell>{quotation.commercialScore}</TableCell>
                    <TableCell className="font-medium">
                      {quotation.weightedScore}
                    </TableCell>
                    <TableCell>
                      {quotation.deviations.length
                        ? quotation.deviations.join("; ")
                        : "No deviations"}
                    </TableCell>
                  </TableRow>
                ) : null;
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <div className="flex flex-col gap-4">
        <Card>
          <CardHeader>
            <CardTitle>AI recommendation</CardTitle>
            <CardDescription>Explainable ranking result.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {run.rationale.map((reason) => (
              <Alert key={reason}>
                <CheckCircle2 />
                <AlertTitle>{reason}</AlertTitle>
              </Alert>
            ))}
            <Button variant="outline" size="sm">
              Explain why vendor A ranked highest
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Run history</CardTitle>
            <CardDescription>Comparison snapshots.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            {workspaceComparisonRuns.map((comparison) => (
              <div key={comparison.id} className="border p-2">
                <div className="font-medium">{comparison.label}</div>
                <div className="text-xs text-muted-foreground">
                  {comparison.createdAt}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function NegotiationsTab() {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {workspaceNegotiations.map((round) => (
        <Card key={round.id}>
          <CardHeader>
            <CardTitle>
              Round {round.round}: {workspaceVendor(round.vendorId)?.name}
            </CardTitle>
            <CardDescription>{round.clarification}</CardDescription>
            <CardAction>
              <Badge variant={stateVariant(round.status)}>{round.status}</Badge>
            </CardAction>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-2">
              <div className="border p-2">
                <div className="text-muted-foreground">Initial</div>
                <div className="font-medium">
                  {currency.format(round.initialValue)}
                </div>
              </div>
              <div className="border p-2">
                <div className="text-muted-foreground">Revised</div>
                <div className="font-medium">
                  {currency.format(round.revisedValue)}
                </div>
              </div>
            </div>
            {round.concessions.map((concession) => (
              <div key={concession} className="border p-2 text-xs">
                {concession}
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function ApprovalsTab() {
  return (
    <div className="grid gap-4 2xl:grid-cols-[1fr_360px]">
      <Card>
        <CardHeader>
          <CardTitle>Approval workflow</CardTitle>
          <CardDescription>
            Current state: Pending Finance Approval.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-4">
          {workspaceApprovals.map((step) => (
            <div key={step.id} className="border p-3">
              <div className="flex items-center justify-between gap-2">
                <div className="font-medium">{step.label}</div>
                <Badge variant={stateVariant(step.state)}>{step.state}</Badge>
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                {step.approver}
              </div>
              <div className="mt-3 text-xs">
                {step.slaHoursRemaining
                  ? `${step.slaHoursRemaining}h SLA remaining`
                  : "SLA cleared"}
              </div>
              {step.delegatedTo ? (
                <div className="mt-1 text-xs text-muted-foreground">
                  Delegated to {step.delegatedTo}
                </div>
              ) : null}
            </div>
          ))}
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Approval history</CardTitle>
          <CardDescription>Audit trail and escalation signals.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          {workspaceApprovals.flatMap((step) =>
            step.history.map((event) => (
              <div key={`${step.id}-${event}`} className="border p-2">
                <div className="font-medium">{step.label}</div>
                <div className="text-xs text-muted-foreground">{event}</div>
              </div>
            )),
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function AwardsTab() {
  const award = workspaceAwards[0];
  const vendor = workspaceVendor(award.vendorId);

  return (
    <div className="grid gap-4 2xl:grid-cols-[1fr_360px]">
      <Card>
        <CardHeader>
          <CardTitle>Award recommendation</CardTitle>
          <CardDescription>{award.rationale}</CardDescription>
          <CardAction>
            <Badge>{vendor?.name}</Badge>
          </CardAction>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-3">
          <MetricCard
            title="Awarded vendor"
            value={vendor?.name ?? ""}
            action="single award"
            description="Award package owner"
            footer="Split award not recommended."
          />
          <MetricCard
            title="Final value"
            value={currency.format(award.value)}
            action="negotiated"
            description="BAFO normalized award value"
            footer="Includes bypass cap condition."
          />
          <MetricCard
            title="Savings achieved"
            value={currency.format(award.savings)}
            action="6.0%"
            description="Against pre-negotiation value"
            footer="Finance approval still required."
          />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Downstream triggers</CardTitle>
          <CardDescription>Actions queued after approval.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          {award.downstreamActions.map((action) => (
            <Button
              key={action}
              variant="outline"
              size="sm"
              className="justify-start"
            >
              <ChevronRight data-icon="inline-start" />
              {action}
            </Button>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

function DocumentsTab() {
  return (
    <div className="grid gap-4 2xl:grid-cols-[1fr_360px]">
      <Card>
        <CardHeader>
          <CardTitle>Document vault</CardTitle>
          <CardDescription>
            Categorized requisition documents with OCR and AI tagging.
          </CardDescription>
          <CardAction>
            <Sheet>
              <SheetTrigger asChild>
                <Button size="sm" variant="outline">
                  <Upload data-icon="inline-start" />
                  Upload
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader>
                  <SheetTitle>Document preview</SheetTitle>
                </SheetHeader>
                <div className="p-4 text-sm">
                  Preview and version history opens here without leaving the
                  requisition workspace.
                </div>
              </SheetContent>
            </Sheet>
          </CardAction>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Document</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Version</TableHead>
                <TableHead>OCR</TableHead>
                <TableHead>AI tags</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {workspaceDocuments.map((document) => (
                <TableRow key={document.id}>
                  <TableCell className="font-medium">{document.name}</TableCell>
                  <TableCell>{document.category}</TableCell>
                  <TableCell>{document.version}</TableCell>
                  <TableCell>
                    <ProcessingBadge state={document.ocrState} />
                  </TableCell>
                  <TableCell>{document.aiTags.join(", ")}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Extracted metadata</CardTitle>
          <CardDescription>AI-readable document facts.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-2">
          {workspaceDocuments.flatMap((document) =>
            document.extractedMetadata.map((metadata) => (
              <div key={`${document.id}-${metadata}`} className="border p-2">
                <div className="font-medium">{metadata}</div>
                <div className="text-xs text-muted-foreground">
                  {document.name}
                </div>
              </div>
            )),
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function ActivityTab() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Operational activity timeline</CardTitle>
        <CardDescription>
          Chronological RFQ, quotation, approval, vendor, document, and AI audit
          events.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <TimelineList />
      </CardContent>
    </Card>
  );
}

function TabPanel({ activeTab }: { activeTab: string }) {
  return (
    <>
      <TabsContent value="overview">
        <OverviewTab />
      </TabsContent>
      <TabsContent value="scope">
        <ScopeTab />
      </TabsContent>
      <TabsContent value="ai">
        <AiProcessingTab />
      </TabsContent>
      <TabsContent value="rfqs">
        <RfqsTab />
      </TabsContent>
      <TabsContent value="quotations">
        <QuotationsTab />
      </TabsContent>
      <TabsContent value="comparisons">
        <ComparisonsTab />
      </TabsContent>
      <TabsContent value="negotiations">
        <NegotiationsTab />
      </TabsContent>
      <TabsContent value="approvals">
        <ApprovalsTab />
      </TabsContent>
      <TabsContent value="awards">
        <AwardsTab />
      </TabsContent>
      <TabsContent value="documents">
        <DocumentsTab />
      </TabsContent>
      <TabsContent value="activity">
        <ActivityTab />
      </TabsContent>
      {!workspaceTabs.some((tab) => tab.value === activeTab) ? (
        <TabsContent value={activeTab}>
          <OverviewTab />
        </TabsContent>
      ) : null}
    </>
  );
}

export function RequisitionWorkspacePage() {
  const [activeTab, setActiveTab] = React.useState("overview");
  const [aiPanelOpen, setAiPanelOpen] = React.useState(true);
  const [aiSheetOpen, setAiSheetOpen] = React.useState(false);

  function openAiPanel() {
    if (window.matchMedia("(min-width: 1536px)").matches) {
      setAiPanelOpen(true);
      return;
    }

    setAiSheetOpen(true);
  }

  return (
    <AppShell>
      <div className="flex h-[calc(100svh-5.75rem)] min-h-0 flex-col overflow-hidden">
        <WorkspaceCommandBar
          aiPanelOpen={aiPanelOpen}
          onOpenAiPanel={openAiPanel}
        />
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="min-h-0 flex-1 overflow-hidden"
        >
          <div className="border-b px-4 py-2 lg:hidden">
            <div className="overflow-x-auto">
              <TabsList variant="line" className="w-max">
                {workspaceTabs.map((tab) => (
                  <TabsTrigger key={tab.value} value={tab.value}>
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>
          </div>
          <div className="flex min-h-0 flex-1">
            <ContextNav activeTab={activeTab} onTabChange={setActiveTab} />
            <ScrollArea className="min-w-0 flex-1">
              <div className="p-4 lg:p-6">
                <div className="hidden pb-4">
                  <TabsList
                    variant="line"
                    className="max-w-full overflow-x-auto"
                  >
                    {workspaceTabs.map((tab) => (
                      <TabsTrigger key={tab.value} value={tab.value}>
                        {tab.label}
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </div>
                <TabPanel activeTab={activeTab} />
              </div>
            </ScrollArea>
            {aiPanelOpen ? (
              <AiPanel className="hidden w-[340px] shrink-0 2xl:flex" />
            ) : null}
            <Sheet open={aiSheetOpen} onOpenChange={setAiSheetOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="sm"
                  className="fixed right-4 top-36 z-30 2xl:hidden"
                >
                  <Sparkles data-icon="inline-start" />
                  Case AI
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[92vw] min-w-0 sm:max-w-[420px]"
              >
                <SheetHeader>
                  <SheetTitle>AI Procurement Co-pilot</SheetTitle>
                </SheetHeader>
                <AiPanel className="h-full border-l-0" />
              </SheetContent>
            </Sheet>
            <Button
              variant="outline"
              size="icon-sm"
              className="absolute right-3 top-[176px] hidden 2xl:inline-flex"
              onClick={() => setAiPanelOpen((open) => !open)}
            >
              {aiPanelOpen ? <ChevronRight /> : <ChevronLeft />}
              <span className="sr-only">Toggle AI panel</span>
            </Button>
          </div>
        </Tabs>
      </div>
    </AppShell>
  );
}
