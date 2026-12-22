import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  HERO_DOCUMENTS,
  runHeroMcpTool,
  DOCUVIBES_TENANTS,
  runDocuVibesMcp,
  CLEARPORT_WORKFLOWS,
  simulateClearPortWebhook,
  FLUENTIA_STAGES,
  getFluentiaStagePayload,
} from "../src/lib/consoleHelpers.ts";

describe("consoleHelpers deterministic engines", () => {
  it("provides Invoice and Bill of Lading documents for HeroWorkbench", () => {
    assert.equal(HERO_DOCUMENTS.invoice.filename, "Invoice_ACME_04.pdf");
    assert.equal(HERO_DOCUMENTS.invoice.tenant, "org_apex");
    assert.equal(HERO_DOCUMENTS.bol.filename, "Container_BoL_19.pdf");
    assert.equal(HERO_DOCUMENTS.bol.tenant, "org_maritime");
  });

  it("scopes Hero MCP responses strictly to the selected document tenant", () => {
    for (const tool of ["search_documents", "share_document", "upload_document"] as const) {
      const res = runHeroMcpTool("bol", tool);
      assert.equal(res.status, "200 OK");
      assert.equal(res.tenant, "org_maritime");
      assert.equal(res.method, `tools/call:${tool}`);
      assert.equal(res.payload.tenant, "org_maritime");
      assert.ok(res.latencyMs > 0);
    }
  });

  it("isolates all 4 DocuVibes client tenants across search, share, upload, and delete", () => {
    assert.equal(DOCUVIBES_TENANTS.length, 4);
    const blobPrefixes = new Set(DOCUVIBES_TENANTS.map((t) => t.blobContainer));
    assert.equal(blobPrefixes.size, 4);

    for (const tenant of DOCUVIBES_TENANTS) {
      for (const tool of ["search", "share", "upload", "delete"] as const) {
        const res = runDocuVibesMcp(tenant.id, tool);
        assert.equal(res.tenantId, tenant.id);
        assert.equal(res.tool, tool);
        assert.equal(res.status, "200 OK");
        assert.equal(res.body.tenant_id, tenant.id);
      }
    }
  });

  it("covers 5 ClearPort container document workflows and builds sequential webhook receipts", () => {
    assert.equal(CLEARPORT_WORKFLOWS.length, 5);
    const receipt = simulateClearPortWebhook("customs", 3);
    assert.equal(receipt.httpStatus, 200);
    assert.equal(receipt.workflowId, "customs");
    assert.match(receipt.eventId, /003$/);
    assert.ok(receipt.latencyMs > 0);
  });

  it("exposes 4 Fluentia workflow stages and clamps out-of-range indices", () => {
    assert.deepEqual(
      FLUENTIA_STAGES.map((s) => s.title),
      ["Webhook Ingested", "OCR Extraction", "Rule Routing", "Status Synced"],
    );
    assert.equal(getFluentiaStagePayload(-5).id, FLUENTIA_STAGES[0].id);
    assert.equal(getFluentiaStagePayload(99).id, FLUENTIA_STAGES[3].id);
  });
});
