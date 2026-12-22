export type HeroDocId = "invoice" | "bol";
export type HeroMcpTool =
  | "search_documents"
  | "share_document"
  | "upload_document";

export interface HeroDocumentSpec {
  readonly id: HeroDocId;
  readonly label: string;
  readonly filename: string;
  readonly tenant: string;
  readonly azureBlobPath: string;
  readonly ocrEngine: string;
  readonly confidence: string;
  readonly extractedFields: readonly {
    readonly key: string;
    readonly value: string;
  }[];
  readonly schematicLines: readonly {
    readonly label: string;
    readonly widthPct: number;
  }[];
}

export interface HeroMcpResponse {
  readonly method: string;
  readonly tenant: string;
  readonly status: "200 OK";
  readonly latencyMs: number;
  readonly payload: Record<string, unknown>;
}

export const HERO_DOCUMENTS: Record<HeroDocId, HeroDocumentSpec> = {
  invoice: {
    id: "invoice",
    label: "Freight Invoice",
    filename: "Invoice_ACME_04.pdf",
    tenant: "org_apex",
    azureBlobPath: "az://docuvibes/org_apex/2026/Invoice_ACME_04.pdf",
    ocrEngine: "Docker AI OCR v2.4",
    confidence: "99.1%",
    extractedFields: [
      { key: "doc_id", value: "DOC-88412" },
      { key: "vendor", value: "Apex Freight Forwarding" },
      { key: "amount_due", value: "USD 14,280.00" },
      { key: "routing_queue", value: "webhook.ap.verified" },
    ],
    schematicLines: [
      { label: "INVOICE #88412", widthPct: 58 },
      { label: "ISSUER: APEX FREIGHT", widthPct: 82 },
      { label: "LINE ITEMS (04)", widthPct: 92 },
      { label: "TOTAL USD 14,280.00", widthPct: 68 },
    ],
  },
  bol: {
    id: "bol",
    label: "Bill of Lading",
    filename: "Container_BoL_19.pdf",
    tenant: "org_maritime",
    azureBlobPath: "az://docuvibes/org_maritime/2026/Container_BoL_19.pdf",
    ocrEngine: "Docker AI OCR v2.4",
    confidence: "98.7%",
    extractedFields: [
      { key: "doc_id", value: "BOL-19044" },
      { key: "container_no", value: "MSCU-492817-4" },
      { key: "port_of_entry", value: "Nhava Sheva (INNSA)" },
      { key: "routing_queue", value: "webhook.customs.ready" },
    ],
    schematicLines: [
      { label: "B/L REF: BOL-19044", widthPct: 64 },
      { label: "CONTAINER MSCU-492817-4", widthPct: 88 },
      { label: "VESSEL MANIFEST", widthPct: 76 },
      { label: "CUSTOMS CLEARANCE", widthPct: 72 },
    ],
  },
};

export function runHeroMcpTool(
  docId: HeroDocId,
  tool: HeroMcpTool,
): HeroMcpResponse {
  const doc = HERO_DOCUMENTS[docId];
  const primaryRef = doc.extractedFields[0].value;

  if (tool === "search_documents") {
    return {
      method: "tools/call:search_documents",
      tenant: doc.tenant,
      status: "200 OK",
      latencyMs: docId === "invoice" ? 42 : 48,
      payload: {
        tenant: doc.tenant,
        query: primaryRef,
        matches: [
          {
            doc_id: primaryRef,
            file: doc.filename,
            storage: doc.azureBlobPath,
            ocr_confidence: doc.confidence,
          },
        ],
      },
    };
  }

  if (tool === "share_document") {
    return {
      method: "tools/call:share_document",
      tenant: doc.tenant,
      status: "200 OK",
      latencyMs: docId === "invoice" ? 64 : 71,
      payload: {
        tenant: doc.tenant,
        doc_id: primaryRef,
        provider: "Microsoft Graph OAuth 2.0",
        permission: "read_only_scoped",
        expires_in: "24h",
      },
    };
  }

  return {
    method: "tools/call:upload_document",
    tenant: doc.tenant,
    status: "200 OK",
    latencyMs: docId === "invoice" ? 89 : 94,
    payload: {
      tenant: doc.tenant,
      file: doc.filename,
      blob_uri: doc.azureBlobPath,
      ocr_worker: "docker-ocr-pool-02",
      webhook_event: "document.indexed",
    },
  };
}

export type DocuVibesTenantId = "org_01" | "org_02" | "org_03" | "org_04";
export type DocuVibesTool = "search" | "share" | "upload" | "delete";

export interface DocuVibesTenant {
  readonly id: DocuVibesTenantId;
  readonly name: string;
  readonly sector: string;
  readonly blobContainer: string;
  readonly graphAuth: string;
  readonly workerPod: string;
  readonly webhookEndpoint: string;
  readonly indexedDocs: number;
  readonly sampleDocId: string;
  readonly sampleDocName: string;
}

export interface DocuVibesMcpResult {
  readonly tenantId: DocuVibesTenantId;
  readonly tool: DocuVibesTool;
  readonly status: "200 OK";
  readonly latencyMs: number;
  readonly command: string;
  readonly body: Record<string, unknown>;
}

export const DOCUVIBES_TENANTS: readonly DocuVibesTenant[] = [
  {
    id: "org_01",
    name: "Client Org 01",
    sector: "Freight & Customs",
    blobContainer: "az-storage://tenant-01-docs/",
    graphAuth: "Azure App Reg #01 (OAuth 2.0 Active)",
    workerPod: "ocr-docker-worker-01",
    webhookEndpoint: "https://hooks.org01.internal/doc-events",
    indexedDocs: 1840,
    sampleDocId: "DV-1042",
    sampleDocName: "Customs_Manifest_Q4.pdf",
  },
  {
    id: "org_02",
    name: "Client Org 02",
    sector: "Supply Chain Ops",
    blobContainer: "az-storage://tenant-02-docs/",
    graphAuth: "Azure App Reg #02 (OAuth 2.0 Active)",
    workerPod: "ocr-docker-worker-02",
    webhookEndpoint: "https://hooks.org02.internal/ingest",
    indexedDocs: 1295,
    sampleDocId: "DV-2098",
    sampleDocName: "Vendor_Statement_Nov.pdf",
  },
  {
    id: "org_03",
    name: "Client Org 03",
    sector: "Enterprise Legal",
    blobContainer: "az-storage://tenant-03-docs/",
    graphAuth: "Azure App Reg #03 (OAuth 2.0 Active)",
    workerPod: "ocr-docker-worker-01",
    webhookEndpoint: "https://hooks.org03.internal/contracts",
    indexedDocs: 960,
    sampleDocId: "DV-3115",
    sampleDocName: "MSA_Renewal_2026.pdf",
  },
  {
    id: "org_04",
    name: "Client Org 04",
    sector: "Finance & Audit",
    blobContainer: "az-storage://tenant-04-docs/",
    graphAuth: "Azure App Reg #04 (OAuth 2.0 Active)",
    workerPod: "ocr-docker-worker-03",
    webhookEndpoint: "https://hooks.org04.internal/ledger",
    indexedDocs: 2150,
    sampleDocId: "DV-4409",
    sampleDocName: "Quarterly_Invoice_Batch.pdf",
  },
];

export function runDocuVibesMcp(
  tenantId: DocuVibesTenantId,
  tool: DocuVibesTool,
): DocuVibesMcpResult {
  const tenant =
    DOCUVIBES_TENANTS.find((item) => item.id === tenantId) ??
    DOCUVIBES_TENANTS[0];

  switch (tool) {
    case "search":
      return {
        tenantId: tenant.id,
        tool,
        status: "200 OK",
        latencyMs: 39,
        command: `mcp.call("document_search", { tenant: "${tenant.id}" })`,
        body: {
          tenant_id: tenant.id,
          isolated_partition: tenant.blobContainer,
          hits: 1,
          document: {
            id: tenant.sampleDocId,
            file: tenant.sampleDocName,
            ocr_status: "extracted",
          },
        },
      };
    case "share":
      return {
        tenantId: tenant.id,
        tool,
        status: "200 OK",
        latencyMs: 62,
        command: `mcp.call("document_share", { tenant: "${tenant.id}", docId: "${tenant.sampleDocId}" })`,
        body: {
          tenant_id: tenant.id,
          doc_id: tenant.sampleDocId,
          graph_api: "POST /v1.0/drives/items/createLink",
          scope: "organization",
          shared: true,
        },
      };
    case "upload":
      return {
        tenantId: tenant.id,
        tool,
        status: "200 OK",
        latencyMs: 88,
        command: `mcp.call("document_upload", { tenant: "${tenant.id}", file: "${tenant.sampleDocName}" })`,
        body: {
          tenant_id: tenant.id,
          blob_uri: `${tenant.blobContainer}${tenant.sampleDocName}`,
          ocr_container: tenant.workerPod,
          webhook_dispatched: tenant.webhookEndpoint,
        },
      };
    case "delete":
      return {
        tenantId: tenant.id,
        tool,
        status: "200 OK",
        latencyMs: 51,
        command: `mcp.call("document_delete", { tenant: "${tenant.id}", docId: "${tenant.sampleDocId}" })`,
        body: {
          tenant_id: tenant.id,
          doc_id: tenant.sampleDocId,
          storage_purged: true,
          audit_logged: true,
          other_tenants_affected: 0,
        },
      };
  }
}

export type ClearPortWorkflowId =
  | "bol"
  | "customs"
  | "inspection"
  | "gatepass"
  | "packing";

export interface ClearPortWorkflow {
  readonly id: ClearPortWorkflowId;
  readonly label: string;
  readonly shortLabel: string;
  readonly containerRef: string;
  readonly inspectionState: string;
  readonly confidence: string;
  readonly fields: readonly { readonly key: string; readonly value: string }[];
  readonly webhookEvent: string;
}

export interface ClearPortWebhookReceipt {
  readonly eventId: string;
  readonly workflowId: ClearPortWorkflowId;
  readonly eventType: string;
  readonly httpStatus: 200;
  readonly latencyMs: number;
  readonly dbWrite: string;
}

export const CLEARPORT_WORKFLOWS: readonly ClearPortWorkflow[] = [
  {
    id: "bol",
    label: "Bill of Lading",
    shortLabel: "Bill of Lading",
    containerRef: "HLXU-829104-7",
    inspectionState: "Verified against vessel manifest",
    confidence: "99.0%",
    fields: [
      { key: "bol_number", value: "HLCU-2026-8841" },
      { key: "vessel", value: "MV Pacific Meridian" },
      { key: "gross_weight", value: "21,450 kg" },
    ],
    webhookEvent: "container.bol.extracted",
  },
  {
    id: "customs",
    label: "Customs Entry",
    shortLabel: "Customs",
    containerRef: "MSCU-310942-2",
    inspectionState: "Clearance fields mapped to PostgreSQL",
    confidence: "98.6%",
    fields: [
      { key: "declaration_id", value: "CBE-904182" },
      { key: "hs_code", value: "8471.30.10" },
      { key: "clearance_status", value: "RELEASED" },
    ],
    webhookEvent: "container.customs.cleared",
  },
  {
    id: "inspection",
    label: "Inspection Cert",
    shortLabel: "Inspection",
    containerRef: "CMAU-661209-9",
    inspectionState: "Seal integrity and survey logged",
    confidence: "98.9%",
    fields: [
      { key: "seal_number", value: "SL-774920" },
      { key: "inspector_code", value: "IN-SURV-14" },
      { key: "result", value: "PASSED" },
    ],
    webhookEvent: "container.inspection.logged",
  },
  {
    id: "gatepass",
    label: "Terminal Gate Pass",
    shortLabel: "Gate Pass",
    containerRef: "TGHU-504118-3",
    inspectionState: "Gate-out slot verified via partner API",
    confidence: "99.3%",
    fields: [
      { key: "gate_token", value: "GP-4410-WEST" },
      { key: "carrier_plate", value: "PB-65-TR-8821" },
      { key: "slot_window", value: "14:00 - 16:00 IST" },
    ],
    webhookEvent: "container.gatepass.issued",
  },
  {
    id: "packing",
    label: "Packing Manifest",
    shortLabel: "Packing List",
    containerRef: "OOLU-912773-1",
    inspectionState: "Pallet count reconciled with invoice",
    confidence: "98.4%",
    fields: [
      { key: "pallet_count", value: "28 EUR Pallets" },
      { key: "sku_batches", value: "12 Verified" },
      { key: "variance", value: "0 units" },
    ],
    webhookEvent: "container.packing.reconciled",
  },
];

export function simulateClearPortWebhook(
  workflowId: ClearPortWorkflowId,
  sequence: number,
): ClearPortWebhookReceipt {
  const workflow =
    CLEARPORT_WORKFLOWS.find((item) => item.id === workflowId) ??
    CLEARPORT_WORKFLOWS[0];
  const paddedSeq = String(Math.max(1, sequence)).padStart(3, "0");
  const latencies: Record<ClearPortWorkflowId, number> = {
    bol: 76,
    customs: 84,
    inspection: 69,
    gatepass: 61,
    packing: 92,
  };

  return {
    eventId: `evt_${workflow.id}_${paddedSeq}`,
    workflowId: workflow.id,
    eventType: workflow.webhookEvent,
    httpStatus: 200,
    latencyMs: latencies[workflow.id],
    dbWrite: `postgres.container_workflows (${workflow.containerRef})`,
  };
}

export interface FluentiaStage {
  readonly id: string;
  readonly stepNumber: number;
  readonly title: string;
  readonly statusBadge: string;
  readonly durationMs: number;
  readonly summary: string;
  readonly trace: Record<string, unknown>;
}

export const FLUENTIA_STAGES: readonly FluentiaStage[] = [
  {
    id: "ingested",
    stepNumber: 1,
    title: "Webhook Ingested",
    statusBadge: "RECEIVED",
    durationMs: 24,
    summary: "Inbound document webhook validated and queued with correlation ID.",
    trace: {
      event: "workflow.document.received",
      correlation_id: "fl_run_9021",
      source: "partner_webhook_v2",
      signature_valid: true,
    },
  },
  {
    id: "ocr",
    stepNumber: 2,
    title: "OCR Extraction",
    statusBadge: "EXTRACTED",
    durationMs: 310,
    summary: "AI OCR extracts structured metadata fields and line-item values.",
    trace: {
      correlation_id: "fl_run_9021",
      engine: "ai-ocr-pipeline",
      fields_extracted: 14,
      confidence_avg: 0.988,
    },
  },
  {
    id: "routed",
    stepNumber: 3,
    title: "Rule Routing",
    statusBadge: "ORCHESTRATED",
    durationMs: 46,
    summary: "Workflow engine evaluates document type and dispatches downstream step.",
    trace: {
      correlation_id: "fl_run_9021",
      matched_rule: "route_high_value_approval",
      next_handler: "erp_sync_worker",
      retries: 0,
    },
  },
  {
    id: "synced",
    stepNumber: 4,
    title: "Status Synced",
    statusBadge: "COMPLETED",
    durationMs: 38,
    summary: "Audit trail persisted and live status pushed to client dashboard.",
    trace: {
      correlation_id: "fl_run_9021",
      state: "COMPLETED",
      audit_record: "audit_2026_9021",
      webhook_callback: "200 OK",
    },
  },
];

export function getFluentiaStagePayload(stageIndex: number): FluentiaStage {
  const clamped = Math.min(
    FLUENTIA_STAGES.length - 1,
    Math.max(0, Math.floor(stageIndex)),
  );
  return FLUENTIA_STAGES[clamped];
}
