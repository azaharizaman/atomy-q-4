export type WorkspaceStatus = "active" | "pending-approval" | "awarded";
export type ProcessingState =
  | "queued"
  | "ocr"
  | "normalizing"
  | "review"
  | "complete";
export type VendorStatus =
  | "invited"
  | "submitted"
  | "declined"
  | "negotiating"
  | "recommended"
  | "awarded";
export type ApprovalState = "approved" | "pending" | "delegated" | "rejected";
export type ActivityKind =
  | "ai"
  | "rfq"
  | "quotation"
  | "approval"
  | "vendor"
  | "document"
  | "audit";

export type WorkspaceVendor = {
  id: string;
  name: string;
  category: string;
  status: VendorStatus;
  complianceRating: "approved" | "conditional" | "review";
  responseTimeHours: number;
};

export type WorkspaceLineItem = {
  id: string;
  description: string;
  specification: string;
  quantity: number;
  unit: string;
  deliveryRequirement: string;
  normalized: boolean;
  duplicateRisk: "none" | "possible" | "confirmed";
  attachmentIds: string[];
};

export type WorkspaceQuotation = {
  id: string;
  vendorId: string;
  rfqRoundId: string;
  revision: string;
  state: ProcessingState;
  submittedAt: string;
  extractedTotal: number;
  completeness: number;
  complianceDeviationCount: number;
  ocrConfidence: number;
  commercialScore: number;
  technicalScore: number;
  weightedScore: number;
  deviations: string[];
};

export type WorkspaceRfqRound = {
  id: string;
  label: string;
  status: "draft" | "live" | "closed";
  dueDate: string;
  invitedVendorIds: string[];
  revisionHistory: string[];
};

export type WorkspaceComparisonRun = {
  id: string;
  label: string;
  createdAt: string;
  quotationIds: string[];
  recommendedVendorId: string;
  rationale: string[];
};

export type WorkspaceNegotiationRound = {
  id: string;
  vendorId: string;
  round: number;
  status: "open" | "closed";
  initialValue: number;
  revisedValue: number;
  concessions: string[];
  clarification: string;
};

export type WorkspaceApprovalStep = {
  id: string;
  label: string;
  approver: string;
  state: ApprovalState;
  slaHoursRemaining: number;
  history: string[];
  delegatedTo?: string;
  rejectionReason?: string;
};

export type WorkspaceAward = {
  id: string;
  vendorId: string;
  value: number;
  savings: number;
  rationale: string;
  documentIds: string[];
  downstreamActions: string[];
};

export type WorkspaceDocument = {
  id: string;
  name: string;
  category: "Scope" | "Quotation" | "Award" | "Approval" | "Technical";
  version: string;
  ocrState: ProcessingState;
  aiTags: string[];
  extractedMetadata: string[];
};

export type WorkspaceActivity = {
  id: string;
  kind: ActivityKind;
  actor: string;
  title: string;
  detail: string;
  timestamp: string;
};

export type AiInsight = {
  id: string;
  severity: "low" | "medium" | "high";
  title: string;
  detail: string;
  action: string;
};

export const requisitionWorkspace = {
  id: "RFQ-1004",
  number: "REQ-2026-0042",
  title: "Factory Expansion - Electrical Infrastructure Package",
  status: "pending-approval" as WorkspaceStatus,
  stage: "Finance approval",
  slaHoursRemaining: 18,
  risk: "high",
  linkedProject: "KL Lab Expansion",
  owner: "Nora Aziz",
  spendEstimate: 1260000,
  requestedDeliveryDate: "2026-07-30",
};

export const workspaceVendors: WorkspaceVendor[] = [
  {
    id: "VEN-ELEC-01",
    name: "Prima Industrial Services",
    category: "Electrical contractor",
    status: "recommended",
    complianceRating: "approved",
    responseTimeHours: 18,
  },
  {
    id: "VEN-ELEC-02",
    name: "Delta Safety Supply",
    category: "Safety and switchgear",
    status: "submitted",
    complianceRating: "approved",
    responseTimeHours: 24,
  },
  {
    id: "VEN-ELEC-03",
    name: "Northstar Technical",
    category: "Electrical contractor",
    status: "negotiating",
    complianceRating: "conditional",
    responseTimeHours: 31,
  },
  {
    id: "VEN-ELEC-04",
    name: "Kinetic Power Systems",
    category: "Power systems integrator",
    status: "submitted",
    complianceRating: "approved",
    responseTimeHours: 22,
  },
  {
    id: "VEN-ELEC-05",
    name: "Merdeka Controls",
    category: "Controls specialist",
    status: "declined",
    complianceRating: "review",
    responseTimeHours: 40,
  },
  {
    id: "VEN-ELEC-06",
    name: "Satria Electrical Works",
    category: "Electrical contractor",
    status: "invited",
    complianceRating: "approved",
    responseTimeHours: 0,
  },
  {
    id: "VEN-ELEC-07",
    name: "Vector Grid Engineering",
    category: "Grid engineering",
    status: "submitted",
    complianceRating: "approved",
    responseTimeHours: 27,
  },
];

export const workspaceDocuments: WorkspaceDocument[] = [
  {
    id: "DOC-001",
    name: "Electrical infrastructure scope.pdf",
    category: "Scope",
    version: "v3",
    ocrState: "complete",
    aiTags: ["scope", "electrical", "delivery-critical"],
    extractedMetadata: ["11 switchboard references", "3 delivery zones"],
  },
  {
    id: "DOC-002",
    name: "Prima Industrial quotation rev2.pdf",
    category: "Quotation",
    version: "v2",
    ocrState: "complete",
    aiTags: ["recommended", "commercial-best"],
    extractedMetadata: ["MYR 1,184,000 total", "45 day delivery"],
  },
  {
    id: "DOC-003",
    name: "Delta Safety quotation.pdf",
    category: "Quotation",
    version: "v1",
    ocrState: "complete",
    aiTags: ["technical-compliant"],
    extractedMetadata: ["MYR 1,236,500 total", "No testing exclusion"],
  },
  {
    id: "DOC-004",
    name: "Northstar clarification email.eml",
    category: "Quotation",
    version: "v1",
    ocrState: "review",
    aiTags: ["ambiguous", "clarification"],
    extractedMetadata: ["Warranty exclusion detected"],
  },
  {
    id: "DOC-005",
    name: "Finance approval memo.docx",
    category: "Approval",
    version: "draft",
    ocrState: "queued",
    aiTags: ["finance", "pending"],
    extractedMetadata: ["Awaiting controller approval"],
  },
  {
    id: "DOC-006",
    name: "Award rationale draft.pdf",
    category: "Award",
    version: "draft",
    ocrState: "normalizing",
    aiTags: ["award", "saving"],
    extractedMetadata: ["6.0% negotiated saving"],
  },
];

export const workspaceLineItems: WorkspaceLineItem[] = [
  {
    id: "LI-001",
    description: "Main LV switchboard upgrade",
    specification: "Form 4 Type 6, 2500A, IP42 with metering",
    quantity: 2,
    unit: "set",
    deliveryRequirement: "Zone A before shutdown window",
    normalized: true,
    duplicateRisk: "none",
    attachmentIds: ["DOC-001"],
  },
  {
    id: "LI-002",
    description: "Cable tray and containment",
    specification: "Hot-dip galvanized ladder tray, 300mm to 600mm",
    quantity: 680,
    unit: "meter",
    deliveryRequirement: "Staged delivery by floor",
    normalized: true,
    duplicateRisk: "possible",
    attachmentIds: ["DOC-001"],
  },
  {
    id: "LI-003",
    description: "Transformer room earthing package",
    specification: "Copper earth grid, test pits, bonding conductors",
    quantity: 1,
    unit: "lot",
    deliveryRequirement: "Complete before energization",
    normalized: true,
    duplicateRisk: "none",
    attachmentIds: ["DOC-001"],
  },
  {
    id: "LI-004",
    description: "Testing and commissioning",
    specification:
      "IR test, secondary injection, thermal scan, handover dossier",
    quantity: 1,
    unit: "lot",
    deliveryRequirement: "Weekend commissioning support",
    normalized: true,
    duplicateRisk: "none",
    attachmentIds: ["DOC-001", "DOC-004"],
  },
  {
    id: "LI-005",
    description: "Temporary power bypass",
    specification: "Rental generator and bypass cabling for critical loads",
    quantity: 14,
    unit: "day",
    deliveryRequirement: "No production outage above 2 hours",
    normalized: false,
    duplicateRisk: "possible",
    attachmentIds: ["DOC-001"],
  },
];

export const workspaceRfqRounds: WorkspaceRfqRound[] = [
  {
    id: "RFQ-R1",
    label: "Round 1 - Baseline scope",
    status: "closed",
    dueDate: "2026-05-18",
    invitedVendorIds: workspaceVendors.map((vendor) => vendor.id),
    revisionHistory: [
      "Initial scope published",
      "Site walk notes attached",
      "Clarification window extended 24h",
    ],
  },
  {
    id: "RFQ-R2",
    label: "Round 2 - Negotiated BAFO",
    status: "live",
    dueDate: "2026-05-25",
    invitedVendorIds: ["VEN-ELEC-01", "VEN-ELEC-02", "VEN-ELEC-03"],
    revisionHistory: [
      "BAFO round issued to shortlisted vendors",
      "Temporary bypass line clarified",
    ],
  },
];

export const workspaceQuotations: WorkspaceQuotation[] = [
  {
    id: "QT-001",
    vendorId: "VEN-ELEC-01",
    rfqRoundId: "RFQ-R2",
    revision: "rev2",
    state: "complete",
    submittedAt: "2026-05-21 09:30",
    extractedTotal: 1184000,
    completeness: 98,
    complianceDeviationCount: 1,
    ocrConfidence: 96,
    commercialScore: 94,
    technicalScore: 89,
    weightedScore: 92,
    deviations: ["Temporary power rate capped at 10 days"],
  },
  {
    id: "QT-002",
    vendorId: "VEN-ELEC-02",
    rfqRoundId: "RFQ-R2",
    revision: "rev2",
    state: "complete",
    submittedAt: "2026-05-21 10:15",
    extractedTotal: 1236500,
    completeness: 96,
    complianceDeviationCount: 0,
    ocrConfidence: 95,
    commercialScore: 87,
    technicalScore: 94,
    weightedScore: 90,
    deviations: [],
  },
  {
    id: "QT-003",
    vendorId: "VEN-ELEC-03",
    rfqRoundId: "RFQ-R2",
    revision: "rev2",
    state: "normalizing",
    submittedAt: "2026-05-21 11:40",
    extractedTotal: 1199000,
    completeness: 88,
    complianceDeviationCount: 3,
    ocrConfidence: 87,
    commercialScore: 91,
    technicalScore: 78,
    weightedScore: 84,
    deviations: [
      "Warranty excludes generator bypass",
      "Commissioning support optional",
      "Cable tray brand not equivalent",
    ],
  },
  {
    id: "QT-004",
    vendorId: "VEN-ELEC-04",
    rfqRoundId: "RFQ-R1",
    revision: "rev1",
    state: "complete",
    submittedAt: "2026-05-17 16:20",
    extractedTotal: 1298000,
    completeness: 93,
    complianceDeviationCount: 2,
    ocrConfidence: 91,
    commercialScore: 82,
    technicalScore: 88,
    weightedScore: 85,
    deviations: ["Longer delivery lead time", "Partial testing exclusion"],
  },
  {
    id: "QT-005",
    vendorId: "VEN-ELEC-07",
    rfqRoundId: "RFQ-R1",
    revision: "rev1",
    state: "review",
    submittedAt: "2026-05-17 17:05",
    extractedTotal: 1312500,
    completeness: 81,
    complianceDeviationCount: 4,
    ocrConfidence: 78,
    commercialScore: 79,
    technicalScore: 82,
    weightedScore: 80,
    deviations: [
      "Missing commissioning schedule",
      "Insurance certificate expired",
      "Transformer room earthing unclear",
      "Delivery split omitted",
    ],
  },
];

export const workspaceComparisonRuns: WorkspaceComparisonRun[] = [
  {
    id: "CMP-001",
    label: "Round 1 normalized comparison",
    createdAt: "2026-05-18 19:20",
    quotationIds: ["QT-004", "QT-005"],
    recommendedVendorId: "VEN-ELEC-04",
    rationale: ["Higher technical completeness", "Lower clarification load"],
  },
  {
    id: "CMP-002",
    label: "BAFO weighted comparison",
    createdAt: "2026-05-21 14:15",
    quotationIds: ["QT-001", "QT-002", "QT-003"],
    recommendedVendorId: "VEN-ELEC-01",
    rationale: [
      "Best weighted score",
      "Lowest normalized total",
      "Acceptable single deviation with capped exposure",
    ],
  },
];

export const workspaceNegotiations: WorkspaceNegotiationRound[] = [
  {
    id: "NEG-001",
    vendorId: "VEN-ELEC-01",
    round: 1,
    status: "closed",
    initialValue: 1248000,
    revisedValue: 1184000,
    concessions: [
      "Reduced bypass rental rate",
      "Included weekend testing crew",
    ],
    clarification:
      "Vendor accepted fixed rate for temporary power up to 10 days.",
  },
  {
    id: "NEG-002",
    vendorId: "VEN-ELEC-02",
    round: 1,
    status: "closed",
    initialValue: 1269000,
    revisedValue: 1236500,
    concessions: ["Included additional thermal scan"],
    clarification: "No commercial movement on cable tray rates.",
  },
  {
    id: "NEG-003",
    vendorId: "VEN-ELEC-03",
    round: 2,
    status: "open",
    initialValue: 1225000,
    revisedValue: 1199000,
    concessions: ["Discounted commissioning support"],
    clarification: "Warranty and bypass exclusions still unresolved.",
  },
];

export const workspaceApprovals: WorkspaceApprovalStep[] = [
  {
    id: "APR-001",
    label: "Procurement Manager",
    approver: "Nora Aziz",
    state: "approved",
    slaHoursRemaining: 0,
    history: ["Approved sourcing recommendation on 2026-05-21 15:10"],
  },
  {
    id: "APR-002",
    label: "Engineering Lead",
    approver: "Mei Lin",
    state: "approved",
    slaHoursRemaining: 0,
    history: ["Approved technical basis on 2026-05-21 16:05"],
  },
  {
    id: "APR-003",
    label: "Finance Controller",
    approver: "Daniel Tan",
    state: "pending",
    slaHoursRemaining: 18,
    history: ["Approval requested on 2026-05-21 16:20"],
  },
  {
    id: "APR-004",
    label: "Plant Director",
    approver: "Izzat Rahim",
    state: "delegated",
    slaHoursRemaining: 36,
    delegatedTo: "Aisha Rahman",
    history: [
      "Delegated while travelling",
      "Waiting for finance approval first",
    ],
  },
];

export const workspaceAwards: WorkspaceAward[] = [
  {
    id: "AWD-001",
    vendorId: "VEN-ELEC-01",
    value: 1184000,
    savings: 76000,
    rationale:
      "Best weighted score and lowest normalized commercial exposure after BAFO.",
    documentIds: ["DOC-006"],
    downstreamActions: [
      "Create purchase order draft",
      "Prepare vendor award letter",
      "Schedule kickoff with engineering",
    ],
  },
];

export const workspaceActivities: WorkspaceActivity[] = [
  {
    id: "ACT-001",
    kind: "rfq",
    actor: "Nora Aziz",
    title: "BAFO round issued",
    detail: "Round 2 sent to Prima, Delta, and Northstar.",
    timestamp: "2026-05-20 08:30",
  },
  {
    id: "ACT-002",
    kind: "quotation",
    actor: "Prima Industrial Services",
    title: "Quotation revision submitted",
    detail: "Rev2 received and OCR completed with 96% confidence.",
    timestamp: "2026-05-21 09:30",
  },
  {
    id: "ACT-003",
    kind: "ai",
    actor: "AI Normalization Engine",
    title: "Comparison matrix refreshed",
    detail: "Normalized totals, deviations, and weighted scores recalculated.",
    timestamp: "2026-05-21 14:15",
  },
  {
    id: "ACT-004",
    kind: "approval",
    actor: "Nora Aziz",
    title: "Approval package requested",
    detail: "Finance approval requested for Prima recommendation.",
    timestamp: "2026-05-21 16:20",
  },
  {
    id: "ACT-005",
    kind: "document",
    actor: "AI OCR Engine",
    title: "Award rationale draft generated",
    detail: "Draft rationale document created from comparison run CMP-002.",
    timestamp: "2026-05-21 17:05",
  },
];

export const workspaceAiInsights: AiInsight[] = [
  {
    id: "AI-001",
    severity: "high",
    title: "Finance approval is SLA-critical",
    detail:
      "Finance has 18 hours remaining and the award schedule depends on this gate.",
    action: "Prepare controller summary",
  },
  {
    id: "AI-002",
    severity: "medium",
    title: "Northstar remains commercially attractive but risky",
    detail:
      "Their price is close to Prima, but technical exclusions reduce weighted score.",
    action: "Request warranty clarification",
  },
  {
    id: "AI-003",
    severity: "medium",
    title: "Temporary power bypass is the main ambiguity",
    detail:
      "Two quotations treat bypass duration differently. Keep it explicit in award conditions.",
    action: "Generate award condition",
  },
];

export function workspaceVendor(vendorId: string) {
  return workspaceVendors.find((vendor) => vendor.id === vendorId);
}

export function workspaceQuotation(quotationId: string) {
  return workspaceQuotations.find((quotation) => quotation.id === quotationId);
}

export const workspaceDerived = {
  get invitedVendorCount() {
    return workspaceRfqRounds[0]?.invitedVendorIds.length ?? 0;
  },
  get submittedQuotationCount() {
    return workspaceQuotations.length;
  },
  get processingQuotationCount() {
    return workspaceQuotations.filter(
      (quotation) => quotation.state !== "complete",
    ).length;
  },
  get latestComparisonRun() {
    return workspaceComparisonRuns[workspaceComparisonRuns.length - 1];
  },
  get recommendedVendor() {
    return workspaceVendor(this.latestComparisonRun.recommendedVendorId);
  },
  get pendingApproval() {
    return workspaceApprovals.find((approval) => approval.state === "pending");
  },
  get awardValue() {
    return workspaceAwards.reduce((total, award) => total + award.value, 0);
  },
  get savingsAchieved() {
    return workspaceAwards.reduce((total, award) => total + award.savings, 0);
  },
  get participationRate() {
    return Math.round(
      (workspaceVendors.filter(
        (vendor) =>
          vendor.status === "submitted" ||
          vendor.status === "recommended" ||
          vendor.status === "negotiating",
      ).length /
        this.invitedVendorCount) *
        100,
    );
  },
  get averageOcrConfidence() {
    return Math.round(
      workspaceQuotations.reduce(
        (total, quotation) => total + quotation.ocrConfidence,
        0,
      ) / workspaceQuotations.length,
    );
  },
};
