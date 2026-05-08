import {
  AlertTriangle,
  Building2,
  Download,
  FileCheck2,
  ShieldCheck,
  SlidersHorizontal,
  TrendingUp,
  Users,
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
  mockRequisitions,
  mockVendors,
} from "@/lib/mock-data";
import {
  requisitionWorkspace,
  workspaceAwards,
  workspaceComparisonRuns,
  workspaceDerived,
  workspaceQuotations,
  workspaceVendor,
  workspaceVendors,
  type WorkspaceVendor,
} from "@/lib/requisition-workspace-mock";

const currency = new Intl.NumberFormat("en-MY", {
  style: "currency",
  currency: "MYR",
  maximumFractionDigits: 0,
});

type VendorIntelligence = {
  id: string;
  name: string;
  category: string;
  masterStatus: "approved" | "review";
  compliance: WorkspaceVendor["complianceRating"];
  participation: string;
  quotationCount: number;
  avgWeightedScore: number;
  bestTotal: number | null;
  responseTimeHours: number;
  risk: "low" | "medium" | "high";
  evidence: string;
};

const masterStatusByName = new Map(
  mockVendors.map((vendor) => [
    vendor.name,
    vendor.status as VendorIntelligence["masterStatus"],
  ]),
);

const vendorIntelligence: VendorIntelligence[] = workspaceVendors.map(
  (vendor) => {
    const quotations = workspaceQuotations.filter(
      (quotation) => quotation.vendorId === vendor.id,
    );
    const avgWeightedScore = quotations.length
      ? Math.round(
          quotations.reduce(
            (total, quotation) => total + quotation.weightedScore,
            0,
          ) / quotations.length,
        )
      : 0;
    const bestTotal = quotations.length
      ? Math.min(...quotations.map((quotation) => quotation.extractedTotal))
      : null;
    const risk: VendorIntelligence["risk"] =
      vendor.complianceRating === "review" || avgWeightedScore < 82
        ? "high"
        : vendor.complianceRating === "conditional" ||
            vendor.responseTimeHours > 30
          ? "medium"
          : "low";

    return {
      id: vendor.id,
      name: vendor.name,
      category: vendor.category,
      masterStatus: masterStatusByName.get(vendor.name) ?? "review",
      compliance: vendor.complianceRating,
      participation: vendor.status,
      quotationCount: quotations.length,
      avgWeightedScore,
      bestTotal,
      responseTimeHours: vendor.responseTimeHours,
      risk,
      evidence:
        vendor.id === workspaceDerived.recommendedVendor?.id
          ? (workspaceComparisonRuns.at(-1)?.rationale.join("; ") ??
            "Recommended in latest comparison run")
          : (quotations.at(0)?.deviations.at(0) ??
            "No material exception recorded in active workspace"),
    };
  },
);

const approvedCount = vendorIntelligence.filter(
  (vendor) => vendor.masterStatus === "approved",
).length;
const reviewCount = vendorIntelligence.length - approvedCount;
const compliantCount = vendorIntelligence.filter(
  (vendor) => vendor.compliance === "approved",
).length;
const quotedCount = vendorIntelligence.filter(
  (vendor) => vendor.quotationCount > 0,
).length;
const highRiskCount = vendorIntelligence.filter(
  (vendor) => vendor.risk === "high",
).length;
const categoryCoverage = Array.from(
  new Set(vendorIntelligence.map((vendor) => vendor.category)),
);
const recommendedVendor = vendorIntelligence.find(
  (vendor) => vendor.id === workspaceDerived.recommendedVendor?.id,
);
const awardVendor = workspaceVendor(workspaceAwards[0]?.vendorId);

const vendorMetrics = [
  {
    label: "Approved master records",
    value: `${approvedCount}/${vendorIntelligence.length}`,
    description: `${reviewCount} vendors still require commercial or compliance review.`,
    badge: `${dashboardSummary.approvedVendorCoveragePercent}% central`,
  },
  {
    label: "Compliance clear",
    value: `${compliantCount}`,
    description: "Workspace vendors with approved compliance rating.",
    badge: `${Math.round((compliantCount / vendorIntelligence.length) * 100)}%`,
  },
  {
    label: "Quotation participation",
    value: `${quotedCount}/${workspaceDerived.invitedVendorCount}`,
    description: `${workspaceDerived.participationRate}% participation in the active electrical package.`,
    badge: "live RFQ",
  },
  {
    label: "Risk watchlist",
    value: `${highRiskCount}`,
    description: "Vendors with review compliance or weak weighted score.",
    badge: requisitionWorkspace.risk,
  },
];

const categoryRows = categoryCoverage.map((category) => {
  const vendors = vendorIntelligence.filter(
    (vendor) => vendor.category === category,
  );
  const submitted = vendors.filter(
    (vendor) => vendor.quotationCount > 0,
  ).length;

  return {
    category,
    vendors: vendors.length,
    submitted,
    coverage: Math.round((submitted / vendors.length) * 100),
  };
});

function badgeVariant(value: string) {
  if (["approved", "recommended", "awarded", "low"].includes(value)) {
    return "default" as const;
  }

  if (["review", "declined", "high"].includes(value)) {
    return "destructive" as const;
  }

  return "secondary" as const;
}

function MetricCard({ metric }: { metric: (typeof vendorMetrics)[number] }) {
  return (
    <Card size="sm">
      <CardHeader>
        <CardTitle>{metric.label}</CardTitle>
        <CardDescription>{metric.description}</CardDescription>
        <CardAction>
          <Badge variant="secondary">{metric.badge}</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-semibold tracking-normal">
          {metric.value}
        </div>
      </CardContent>
    </Card>
  );
}

export function VendorIntelligencePage() {
  const activeBudget = mockRequisitions
    .filter((requisition) => requisition.status === "active")
    .reduce((total, requisition) => total + requisition.budget, 0);

  return (
    <AppShell>
      <div className="flex flex-col gap-4 p-4 lg:p-6">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between">
          <div className="flex min-w-0 flex-col gap-1">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Building2 className="size-4" />
              Vendor master intelligence
            </div>
            <h1 className="text-2xl font-semibold tracking-normal">Vendors</h1>
            <p className="max-w-3xl text-sm text-muted-foreground">
              Compliance posture, RFQ participation, quotation quality, and
              award evidence for the active procurement workspace.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button variant="outline">
              <SlidersHorizontal data-icon="inline-start" />
              Segment
            </Button>
            <Button>
              <Download data-icon="inline-start" />
              Export vendor pack
            </Button>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {vendorMetrics.map((metric) => (
            <MetricCard key={metric.label} metric={metric} />
          ))}
        </div>

        <div className="grid gap-4 xl:grid-cols-[1fr_360px]">
          <Card>
            <CardHeader>
              <CardTitle>Vendor performance ledger</CardTitle>
              <CardDescription>
                Master status is reconciled against workspace quotations,
                response time, compliance, and weighted comparison score.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Vendor</TableHead>
                    <TableHead>Compliance</TableHead>
                    <TableHead>Participation</TableHead>
                    <TableHead className="text-right">Score</TableHead>
                    <TableHead className="text-right">Best total</TableHead>
                    <TableHead>Risk</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {vendorIntelligence.map((vendor) => (
                    <TableRow key={vendor.id}>
                      <TableCell>
                        <div className="font-medium">{vendor.name}</div>
                        <div className="text-xs text-muted-foreground">
                          {vendor.category} · {vendor.id}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-1">
                          <Badge variant={badgeVariant(vendor.compliance)}>
                            {vendor.compliance}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            master {vendor.masterStatus}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex flex-col gap-1">
                          <Badge variant={badgeVariant(vendor.participation)}>
                            {vendor.participation}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {vendor.quotationCount} quotation records
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {vendor.avgWeightedScore || "—"}
                      </TableCell>
                      <TableCell className="text-right tabular-nums">
                        {vendor.bestTotal
                          ? currency.format(vendor.bestTotal)
                          : "—"}
                      </TableCell>
                      <TableCell>
                        <Badge variant={badgeVariant(vendor.risk)}>
                          {vendor.risk}
                        </Badge>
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
                <CardTitle>Recommended vendor evidence</CardTitle>
                <CardDescription>
                  {workspaceComparisonRuns.at(-1)?.label} ·{" "}
                  {workspaceComparisonRuns.at(-1)?.createdAt}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 size-4 text-muted-foreground" />
                  <div className="min-w-0">
                    <div className="text-sm font-medium">
                      {recommendedVendor?.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {recommendedVendor?.evidence}
                    </div>
                  </div>
                </div>
                <Separator />
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-muted-foreground">
                      Award value
                    </span>
                    <span className="font-medium">
                      {currency.format(workspaceDerived.awardValue)}
                    </span>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs text-muted-foreground">
                      Savings
                    </span>
                    <span className="font-medium">
                      {currency.format(workspaceDerived.savingsAchieved)}
                    </span>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground">
                  Award record currently resolves to{" "}
                  {awardVendor?.name ?? "the recommended vendor"} for{" "}
                  {requisitionWorkspace.number}.
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" size="sm">
                  <FileCheck2 data-icon="inline-start" />
                  Open evidence pack
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Category coverage</CardTitle>
                <CardDescription>
                  Coverage by category from the active RFQ vendor set.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                {categoryRows.map((row) => (
                  <div key={row.category} className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="truncate text-sm font-medium">
                          {row.category}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {row.submitted}/{row.vendors} submitted
                        </div>
                      </div>
                      <span className="text-xs tabular-nums text-muted-foreground">
                        {row.coverage}%
                      </span>
                    </div>
                    <Progress value={row.coverage} />
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Operational signals</CardTitle>
                <CardDescription>
                  Supplier master controls tied to sourcing operations.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-3 gap-2">
                <div className="flex flex-col gap-1 border p-2">
                  <Users className="size-4 text-muted-foreground" />
                  <span className="text-lg font-semibold">
                    {workspaceDerived.invitedVendorCount}
                  </span>
                  <span className="text-xs text-muted-foreground">invited</span>
                </div>
                <div className="flex flex-col gap-1 border p-2">
                  <TrendingUp className="size-4 text-muted-foreground" />
                  <span className="text-lg font-semibold">
                    {currency.format(activeBudget)}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    active exposure
                  </span>
                </div>
                <div className="flex flex-col gap-1 border p-2">
                  <AlertTriangle className="size-4 text-muted-foreground" />
                  <span className="text-lg font-semibold">{highRiskCount}</span>
                  <span className="text-xs text-muted-foreground">
                    risk flags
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
