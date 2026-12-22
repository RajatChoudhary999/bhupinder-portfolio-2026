import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  profile,
  impactMetrics,
  projects,
  capabilityPillars,
  experiences,
  education,
  resolveResumeHref,
  resolveProjectLink,
} from "../src/data/portfolio.ts";

describe("portfolio data invariants", () => {
  it("contains exact verified contact and profile fields", () => {
    assert.equal(profile.name, "Bhupendra Kanyal");
    assert.equal(profile.role, "Senior Full Stack Developer");
    assert.equal(profile.email, "kanyalgbhupendra@gmail.com");
    assert.equal(profile.phoneDisplay, "+91 98708 44474");
    assert.equal(profile.phoneHref, "tel:+919870844474");
    assert.equal(
      profile.linkedin,
      "https://www.linkedin.com/in/bhupendra-kanyal-334738231/",
    );
    assert.equal(profile.github, "https://github.com/BhupendraKanyal");
  });

  it("provides exactly 5 paired impact metrics matching the spec", () => {
    assert.equal(impactMetrics.length, 5);
    assert.deepEqual(
      impactMetrics.map((m) => m.value),
      ["4+ Years", "4 Junior Devs", "20+ Microservices", "-45% Manual Ops", "-35% Query Time"],
    );
  });

  it("lists DocuVibes, ClearPort, and Fluentia in order without dead # links", () => {
    assert.deepEqual(
      projects.map((p) => p.id),
      ["docuvibes", "clearport", "fluentia"],
    );
    for (const project of projects) {
      assert.notEqual(project.liveUrl, "#");
      assert.ok(project.statusLabel.length > 0);
      assert.ok(project.stack.length >= 5);
    }
  });

  it("covers all resume technologies across 5 capability pillars", () => {
    assert.equal(capabilityPillars.length, 5);
    const allSkills = capabilityPillars.flatMap((pillar) => pillar.items);
    const required = [
      "Node.js",
      "Express.js",
      "TypeScript",
      "Webhooks",
      "OAuth 2.0",
      "Microsoft Azure (App Registrations, Azure Storage)",
      "Microsoft Graph API",
      "Docker",
      "MCP (Model Context Protocol)",
      "Agentic AI",
      "AI OCR",
      "Tesseract OCR",
      "Custom GPTs",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Elasticsearch",
      "React.js",
      "Angular (v14+)",
      "ASP.NET MVC",
    ];
    for (const skill of required) {
      assert.ok(allSkills.includes(skill), `Missing required skill: ${skill}`);
    }
  });

  it("includes 3 chronological roles and both MCA and BCA degrees", () => {
    assert.deepEqual(
      experiences.map((e) => e.company),
      [
        "NLD India Software Pvt. Ltd.",
        "Rezolve.ai",
        "Arohar Technologies Pvt. Ltd.",
      ],
    );
    assert.equal(experiences[0].isCurrent, true);
    assert.equal(education.length, 2);
    assert.match(education[0].degree, /MCA/);
    assert.match(education[1].degree, /BCA/);
  });

  it("resolves resume link and optional project liveUrl cleanly", () => {
    assert.deepEqual(resolveResumeHref(null), {
      href: "/resume",
      isExternal: false,
    });
    assert.deepEqual(resolveResumeHref("/resume/Bhupendra_Kanyal.pdf"), {
      href: "/resume/Bhupendra_Kanyal.pdf",
      isExternal: true,
    });

    assert.deepEqual(
      resolveProjectLink({ liveUrl: null, statusLabel: "Live with 4 client orgs" }),
      { kind: "badge", label: "Live with 4 client orgs" },
    );
    assert.deepEqual(
      resolveProjectLink({
        liveUrl: "https://docuvibes.example.com",
        statusLabel: "Live with 4 client orgs",
      }),
      {
        kind: "link",
        href: "https://docuvibes.example.com",
        label: "Open live platform",
      },
    );
  });

  it("contains zero em dashes or en dashes in exported data strings", () => {
    const serialized = JSON.stringify({
      profile,
      impactMetrics,
      projects,
      capabilityPillars,
      experiences,
      education,
    });
    assert.equal(serialized.includes("\u2014"), false, "Found em dash");
    assert.equal(serialized.includes("\u2013"), false, "Found en dash");
  });
});
