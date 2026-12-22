import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  resolveProjectLink,
  resolveResumeHref,
} from "../src/data/portfolio.ts";

const root = path.resolve(import.meta.dirname, "..");
const read = (relPath: string) =>
  fs.readFileSync(path.join(root, relPath), "utf8");

describe("code review regression checks", () => {
  it("rejects whitespace-padded '#' in resolveProjectLink and resolveResumeHref", () => {
    assert.deepEqual(
      resolveProjectLink({ liveUrl: "  #  ", statusLabel: "Live with 4 client orgs" }),
      { kind: "badge", label: "Live with 4 client orgs" },
    );
    assert.deepEqual(resolveResumeHref("  #  "), {
      href: "/resume",
      isExternal: false,
    });
  });

  it("registers Tailwind v4 @theme inline font tokens and @page print margins", () => {
    const css = read("src/app/globals.css");
    assert.match(css, /@theme inline\s*\{[\s\S]*--font-display:/);
    assert.match(css, /@theme inline\s*\{[\s\S]*--font-sans:/);
    assert.match(css, /@theme inline\s*\{[\s\S]*--font-mono:/);
    assert.match(css, /@page\s*\{[^}]*margin:/);
  });

  it("clears screen background and prevents mid-block splits in /resume print view", () => {
    const resume = read("src/app/resume/page.tsx");
    assert.match(resume, /print:bg-white/);
    assert.match(resume, /print:pb-0/);
    assert.match(resume, /print:px-0/);
    assert.match(resume, /print:break-inside-avoid/);
  });

  it("gives ImpactBand a horizontal gutter between tablet 2-column items", () => {
    const impact = read("src/components/ImpactBand.tsx");
    assert.match(impact, /sm:gap-x-8/);
  });

  it("keeps ContactSection clipboard cleanup in finally, keeps fallback visible, and fits 320px", () => {
    const contact = read("src/components/ContactSection.tsx");
    assert.match(contact, /finally\s*\{[\s\S]*textarea\?\.remove\(\)/);
    assert.match(contact, /Email copied to clipboard/);
    assert.match(contact, /max-w-full/);
    assert.match(contact, /4 junior\s+developers/);
    assert.doesNotMatch(contact, /setCopyState\("fallback"\);\s*\n\s*scheduleReset\(\)/);
  });

  it("keeps DocuVibesConsole and ClearPortConsole overflow-free on 320px viewports", () => {
    const docu = read("src/components/consoles/DocuVibesConsole.tsx");
    const clear = read("src/components/consoles/ClearPortConsole.tsx");
    assert.match(docu, /grid-cols-2 sm:grid-cols-4/);
    assert.doesNotMatch(docu, /role="tablist"/);
    assert.doesNotMatch(clear, /role="tablist"/);
    assert.match(clear, /break-all/);
  });

  it("uses stable aria-controls and keyboard arrow navigation in SelectedSystems and guards Navbar aria-controls", () => {
    const systems = read("src/components/SelectedSystems.tsx");
    const navbar = read("src/components/Navbar.tsx");
    assert.match(systems, /aria-controls="panel-selected-system"/);
    assert.match(systems, /id="panel-selected-system"/);
    assert.match(systems, /ArrowRight/);
    assert.match(navbar, /aria-controls=\{mobileMenuOpen \? "mobile-nav" : undefined\}/);
  });

  it("keeps Hero H1 visible at initial paint without opacity: 0 delay and keeps ClearPort wording strictly factual", () => {
    const hero = read("src/components/HeroSection.tsx");
    const portfolio = read("src/data/portfolio.ts");
    assert.doesNotMatch(hero, /initial=\{\{\s*opacity:\s*0,\s*y:\s*14/);
    assert.doesNotMatch(portfolio, /clean architecture/);
  });
});
