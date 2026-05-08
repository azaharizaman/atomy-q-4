export const useMockData =
  process.env.NEXT_PUBLIC_USE_MOCK_DATA === undefined ||
  process.env.NEXT_PUBLIC_USE_MOCK_DATA === "true";

export type RequisitionStatus =
  | "draft"
  | "active"
  | "awarded"
  | "closed"
  | "archived";

export type Requisition = {
  id: string;
  title: string;
  status: RequisitionStatus;
  projectId: string;
  owner: string;
  budget: number;
  dueDate: string;
  vendorResponses: number;
  aiRiskScore: number;
};

export type Task = {
  id: string;
  title: string;
  status: "open" | "in-review" | "blocked";
  relatedRequisitionId: string;
  dueDate: string;
};

export type Approval = {
  id: string;
  title: string;
  stage: "pending" | "approved" | "returned";
  relatedRequisitionId: string;
};

export const mockProjects = [
  { id: "prj-001", name: "Johor Maintenance 2026", manager: "Nora Aziz" },
  { id: "prj-002", name: "KL Lab Expansion", manager: "Daniel Tan" },
  {
    id: "prj-003",
    name: "Penang Distribution Upgrade",
    manager: "Izzat Rahim",
  },
];

export const mockRequisitions: Requisition[] = [
  {
    id: "RFQ-1001",
    title: "Pump seal replacement",
    status: "active",
    projectId: "prj-001",
    owner: "Nora Aziz",
    budget: 42000,
    dueDate: "2026-05-18",
    vendorResponses: 4,
    aiRiskScore: 38,
  },
  {
    id: "RFQ-1002",
    title: "Warehouse racking inspection",
    status: "active",
    projectId: "prj-003",
    owner: "Izzat Rahim",
    budget: 18000,
    dueDate: "2026-05-20",
    vendorResponses: 3,
    aiRiskScore: 24,
  },
  {
    id: "RFQ-1003",
    title: "Analytical balance calibration",
    status: "active",
    projectId: "prj-002",
    owner: "Mei Lin",
    budget: 9500,
    dueDate: "2026-05-23",
    vendorResponses: 2,
    aiRiskScore: 41,
  },
  {
    id: "RFQ-1004",
    title: "Protective coating services",
    status: "active",
    projectId: "prj-001",
    owner: "Nora Aziz",
    budget: 76000,
    dueDate: "2026-05-24",
    vendorResponses: 2,
    aiRiskScore: 76,
  },
  {
    id: "RFQ-1005",
    title: "Emergency lighting audit",
    status: "draft",
    projectId: "prj-002",
    owner: "Daniel Tan",
    budget: 11000,
    dueDate: "2026-05-27",
    vendorResponses: 0,
    aiRiskScore: 18,
  },
  {
    id: "RFQ-1006",
    title: "Forklift battery replacement",
    status: "draft",
    projectId: "prj-003",
    owner: "Izzat Rahim",
    budget: 23000,
    dueDate: "2026-05-29",
    vendorResponses: 0,
    aiRiskScore: 28,
  },
  {
    id: "RFQ-1007",
    title: "HVAC annual servicing",
    status: "awarded",
    projectId: "prj-002",
    owner: "Daniel Tan",
    budget: 64000,
    dueDate: "2026-06-04",
    vendorResponses: 5,
    aiRiskScore: 32,
  },
  {
    id: "RFQ-1008",
    title: "Office safety signage",
    status: "closed",
    projectId: "prj-001",
    owner: "Nora Aziz",
    budget: 5200,
    dueDate: "2026-04-28",
    vendorResponses: 3,
    aiRiskScore: 14,
  },
  {
    id: "RFQ-1009",
    title: "Legacy printer lease",
    status: "archived",
    projectId: "prj-003",
    owner: "Izzat Rahim",
    budget: 8800,
    dueDate: "2026-03-12",
    vendorResponses: 1,
    aiRiskScore: 9,
  },
];

export const mockTasks: Task[] = [
  {
    id: "TSK-201",
    title: "Review vendor clarification for RFQ-1001",
    status: "open",
    relatedRequisitionId: "RFQ-1001",
    dueDate: "2026-05-08",
  },
  {
    id: "TSK-202",
    title: "Attach safety scope for coating service",
    status: "in-review",
    relatedRequisitionId: "RFQ-1004",
    dueDate: "2026-05-09",
  },
  {
    id: "TSK-203",
    title: "Resolve budget split for calibration",
    status: "blocked",
    relatedRequisitionId: "RFQ-1003",
    dueDate: "2026-05-10",
  },
];

export const mockApprovals: Approval[] = [
  {
    id: "APR-301",
    title: "Budget approval for RFQ-1004",
    stage: "pending",
    relatedRequisitionId: "RFQ-1004",
  },
  {
    id: "APR-302",
    title: "Award approval for HVAC servicing",
    stage: "approved",
    relatedRequisitionId: "RFQ-1007",
  },
];

export const mockVendors = [
  { id: "VEN-001", name: "Prima Industrial Services", status: "approved" },
  { id: "VEN-002", name: "Delta Safety Supply", status: "approved" },
  { id: "VEN-003", name: "Northstar Technical", status: "review" },
];

export const mockNotifications = [
  {
    id: "NOT-001",
    title: "RFQ-1001 received two supplier responses",
    createdAt: "09:12",
  },
  {
    id: "NOT-002",
    title: "AI Insight Engine flagged RFQ-1004 scope risk",
    createdAt: "08:44",
  },
];

export const mockSystemStatuses = [
  {
    name: "AI Insight Engine",
    status: "operational",
    detail: "Live context scoring available",
  },
  {
    name: "Reporting Engine",
    status: "operational",
    detail: "Dashboards refreshed 2 minutes ago",
  },
  {
    name: "Database Engine",
    status: "operational",
    detail: "Primary Postgres healthy",
  },
  {
    name: "Storage Engine",
    status: "operational",
    detail: "MinIO object store reachable",
  },
  {
    name: "Queue Engine",
    status: "operational",
    detail: "Redis queue accepting work",
  },
];

export function requisitionsByStatus(status: RequisitionStatus) {
  return mockRequisitions.filter(
    (requisition) => requisition.status === status,
  );
}

export const dashboardSummary = {
  get activeRequisitions() {
    return requisitionsByStatus("active").length;
  },
  get draftRequisitions() {
    return requisitionsByStatus("draft").length;
  },
  get openTasks() {
    return mockTasks.filter((task) => task.status !== "blocked").length;
  },
  get pendingApprovals() {
    return mockApprovals.filter((approval) => approval.stage === "pending")
      .length;
  },
  get approvedVendors() {
    return mockVendors.filter((vendor) => vendor.status === "approved").length;
  },
  get activeBudget() {
    return requisitionsByStatus("active").reduce(
      (total, requisition) => total + requisition.budget,
      0,
    );
  },
  get totalBudget() {
    return mockRequisitions.reduce(
      (total, requisition) => total + requisition.budget,
      0,
    );
  },
  get averageActiveVendorResponses() {
    const activeRequisitions = requisitionsByStatus("active");

    return (
      activeRequisitions.reduce(
        (total, requisition) => total + requisition.vendorResponses,
        0,
      ) / activeRequisitions.length
    );
  },
  get highRiskRequisitions() {
    return mockRequisitions.filter(
      (requisition) => requisition.aiRiskScore >= 70,
    ).length;
  },
  get activeBudgetExposurePercent() {
    return Math.round((this.activeBudget / this.totalBudget) * 100);
  },
  get approvedVendorCoveragePercent() {
    return Math.round((this.approvedVendors / mockVendors.length) * 100);
  },
};

export const dashboardKpis = [
  {
    id: "active-requisitions",
    title: "Active requisitions",
    get value() {
      return dashboardSummary.activeRequisitions.toLocaleString("en-MY");
    },
    get action() {
      return `${requisitionsByStatus("draft").length} drafts`;
    },
    get description() {
      return `${dashboardSummary.activeRequisitions} live buying events across ${mockProjects.length} projects.`;
    },
    get footer() {
      return "Counts reconcile with requisition status views.";
    },
    tone: "default",
  },
  {
    id: "active-budget",
    title: "Active budget exposure",
    get value() {
      return dashboardSummary.activeBudget.toLocaleString("en-MY", {
        style: "currency",
        currency: "MYR",
        maximumFractionDigits: 0,
      });
    },
    get action() {
      return `${dashboardSummary.activeBudgetExposurePercent}%`;
    },
    get description() {
      return "Share of total requisition budget currently active.";
    },
    get footer() {
      return "Useful for weekly procurement cash-flow review.";
    },
    tone: "default",
  },
  {
    id: "supplier-response-rate",
    title: "Supplier response depth",
    get value() {
      return dashboardSummary.averageActiveVendorResponses.toFixed(1);
    },
    action: "avg",
    get description() {
      return "Average supplier responses on active requisitions.";
    },
    get footer() {
      return "RFQ-1001 is strongest with 4 responses.";
    },
    tone: "default",
  },
  {
    id: "ai-risk",
    title: "AI risk flags",
    get value() {
      return dashboardSummary.highRiskRequisitions.toLocaleString("en-MY");
    },
    action: "watch",
    get description() {
      return "Requisitions with AI risk score at or above 70.";
    },
    get footer() {
      return "RFQ-1004 needs scope and safety review.";
    },
    tone: "destructive",
  },
  {
    id: "approval-pressure",
    title: "Approval pressure",
    get value() {
      return dashboardSummary.pendingApprovals.toLocaleString("en-MY");
    },
    action: "pending",
    get description() {
      return `${mockApprovals.length} approval records, ${dashboardSummary.pendingApprovals} awaiting action.`;
    },
    get footer() {
      return "Pending approval is linked to RFQ-1004.";
    },
    tone: "destructive",
  },
  {
    id: "vendor-coverage",
    title: "Approved vendor coverage",
    get value() {
      return `${dashboardSummary.approvedVendorCoveragePercent}%`;
    },
    get action() {
      return `${dashboardSummary.approvedVendors}/${mockVendors.length}`;
    },
    get description() {
      return "Vendor master records currently approved for sourcing.";
    },
    get footer() {
      return "One vendor remains in review.";
    },
    tone: "default",
  },
] as const;
