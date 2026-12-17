import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "images", "blog");
mkdirSync(root, { recursive: true });

const covers = [
  ["salesforce-spring-27-release-readiness-checklist", "calendar"],
  ["salesforce-chatgptforce-openai-crm-integration", "conversation"],
  ["salesforce-geminiforce-google-gemini-integration", "network"],
  ["salesforce-to-salesforce-retirement-migration-guide", "bridge"],
  ["salesforce-flow-test-mode-testing-best-practices", "decision"],
  ["salesforce-flow-security-user-context-system-context", "shield"],
  ["salesforce-cpq-vs-revenue-cloud-2027", "compare"],
  ["salesforce-agentforce-multi-agent-architecture", "hub"],
  ["salesforce-guardian-mcp-security-ai-agents", "gateway"],
  ["aiforce-headless-salesforce-crm-architecture", "interfaces"],
  ["salesforce-data-360-snowflake-zero-copy-integration", "data"],
  ["salesforce-web-console-vs-developer-console", "editor"],
  ["salesforce-ai-generated-code-governance", "pipeline"],
  ["salesforce-agentforce-marketing-cloud-conversational-email", "mail"],
  ["salesforce-data-360-rag-evaluation-ai-accuracy", "retrieval"],
];

function motif(kind) {
  const teal = "#165B60";
  const line = "#E4E1DD";
  const ink = "#171A23";
  if (kind === "calendar") {
    return `<rect x="150" y="170" width="280" height="330" fill="#fff" stroke="${line}"/><rect x="150" y="170" width="280" height="56" fill="${teal}"/><rect x="430" y="210" width="520" height="18" fill="${line}"/><rect x="430" y="260" width="460" height="18" fill="${line}"/><rect x="430" y="310" width="500" height="18" fill="${line}"/><rect x="430" y="360" width="380" height="18" fill="${teal}" opacity="0.35"/>`;
  }
  if (kind === "conversation") {
    return `<rect x="180" y="180" width="360" height="160" rx="28" fill="#fff" stroke="${line}"/><rect x="620" y="320" width="390" height="150" rx="28" fill="${teal}"/><circle cx="250" cy="260" r="16" fill="${teal}"/><circle cx="300" cy="260" r="16" fill="${teal}" opacity="0.45"/>`;
  }
  if (kind === "network") {
    return `<circle cx="600" cy="340" r="70" fill="${teal}"/><circle cx="280" cy="220" r="42" fill="#fff" stroke="${teal}" stroke-width="8"/><circle cx="920" cy="220" r="42" fill="#fff" stroke="${teal}" stroke-width="8"/><circle cx="280" cy="480" r="42" fill="#fff" stroke="${teal}" stroke-width="8"/><circle cx="920" cy="480" r="42" fill="#fff" stroke="${teal}" stroke-width="8"/><path d="M320 240 L540 310 M860 240 L660 310 M320 460 L540 370 M860 460 L660 370" stroke="${line}" stroke-width="8"/>`;
  }
  if (kind === "bridge") {
    return `<rect x="160" y="250" width="250" height="180" fill="#fff" stroke="${line}"/><rect x="790" y="250" width="250" height="180" fill="#fff" stroke="${line}"/><path d="M410 340 H790" stroke="${teal}" stroke-width="10"/><circle cx="600" cy="340" r="18" fill="${teal}"/>`;
  }
  if (kind === "decision") {
    return `<path d="M600 160 L760 340 L600 520 L440 340 Z" fill="#fff" stroke="${teal}" stroke-width="8"/><rect x="180" y="300" width="180" height="80" fill="#fff" stroke="${line}"/><rect x="840" y="300" width="180" height="80" fill="#fff" stroke="${line}"/><path d="M360 340 H440 M760 340 H840" stroke="${teal}" stroke-width="8"/>`;
  }
  if (kind === "shield") {
    return `<path d="M600 150 L820 230 V390 C820 500 600 560 600 560 C600 560 380 500 380 390 V230 Z" fill="#fff" stroke="${teal}" stroke-width="8"/><path d="M600 230 L740 280 V390 C740 450 600 490 600 490 C600 490 460 450 460 390 V280 Z" fill="${teal}" opacity="0.18"/>`;
  }
  if (kind === "compare") {
    return `<rect x="170" y="180" width="380" height="320" fill="#fff" stroke="${line}"/><rect x="650" y="180" width="380" height="320" fill="#fff" stroke="${teal}" stroke-width="8"/><rect x="220" y="240" width="280" height="16" fill="${line}"/><rect x="700" y="240" width="280" height="16" fill="${teal}" opacity="0.35"/><rect x="220" y="290" width="220" height="16" fill="${line}"/><rect x="700" y="290" width="240" height="16" fill="${line}"/>`;
  }
  if (kind === "hub") {
    return `<circle cx="600" cy="340" r="64" fill="${teal}"/><circle cx="300" cy="200" r="36" fill="#fff" stroke="${ink}" stroke-width="4"/><circle cx="900" cy="200" r="36" fill="#fff" stroke="${ink}" stroke-width="4"/><circle cx="250" cy="480" r="36" fill="#fff" stroke="${ink}" stroke-width="4"/><circle cx="950" cy="480" r="36" fill="#fff" stroke="${ink}" stroke-width="4"/><path d="M340 220 L550 310 M860 220 L650 310 M286 450 L550 370 M910 450 L650 370" stroke="${line}" stroke-width="8"/>`;
  }
  if (kind === "gateway") {
    return `<rect x="470" y="180" width="260" height="320" fill="#fff" stroke="${teal}" stroke-width="8"/><rect x="160" y="250" width="200" height="180" fill="#fff" stroke="${line}"/><rect x="840" y="250" width="200" height="180" fill="#fff" stroke="${line}"/><path d="M360 340 H470 M730 340 H840" stroke="${teal}" stroke-width="8"/>`;
  }
  if (kind === "interfaces") {
    return `<rect x="450" y="220" width="300" height="240" fill="${teal}"/><rect x="160" y="160" width="200" height="140" fill="#fff" stroke="${line}"/><rect x="840" y="160" width="200" height="140" fill="#fff" stroke="${line}"/><rect x="160" y="400" width="200" height="140" fill="#fff" stroke="${line}"/><rect x="840" y="400" width="200" height="140" fill="#fff" stroke="${line}"/>`;
  }
  if (kind === "data") {
    return `<ellipse cx="320" cy="250" rx="120" ry="40" fill="#fff" stroke="${teal}" stroke-width="8"/><path d="M200 250 V420 C200 442 440 442 440 420 V250" fill="none" stroke="${teal}" stroke-width="8"/><ellipse cx="860" cy="250" rx="120" ry="40" fill="#fff" stroke="${ink}" stroke-width="6"/><path d="M740 250 V420 C740 442 980 442 980 420 V250" fill="none" stroke="${ink}" stroke-width="6"/><path d="M450 340 H730" stroke="${line}" stroke-width="10" stroke-dasharray="16 14"/>`;
  }
  if (kind === "editor") {
    return `<rect x="180" y="160" width="840" height="380" fill="#fff" stroke="${line}"/><rect x="180" y="160" width="840" height="48" fill="${teal}"/><rect x="230" y="260" width="420" height="14" fill="${ink}" opacity="0.7"/><rect x="230" y="300" width="360" height="14" fill="${teal}" opacity="0.45"/><rect x="230" y="340" width="480" height="14" fill="${line}"/><rect x="230" y="380" width="300" height="14" fill="${line}"/>`;
  }
  if (kind === "pipeline") {
    return `<rect x="150" y="270" width="160" height="140" fill="#fff" stroke="${line}"/><rect x="390" y="270" width="160" height="140" fill="#fff" stroke="${teal}" stroke-width="8"/><rect x="630" y="270" width="160" height="140" fill="#fff" stroke="${line}"/><rect x="870" y="270" width="160" height="140" fill="#fff" stroke="${line}"/><path d="M310 340 H390 M550 340 H630 M790 340 H870" stroke="${teal}" stroke-width="8"/>`;
  }
  if (kind === "mail") {
    return `<rect x="220" y="190" width="760" height="320" fill="#fff" stroke="${line}"/><path d="M220 190 L600 390 L980 190" fill="none" stroke="${teal}" stroke-width="8"/><rect x="300" y="430" width="220" height="16" fill="${line}"/>`;
  }
  return `<circle cx="260" cy="340" r="50" fill="${teal}"/><rect x="380" y="250" width="180" height="180" fill="#fff" stroke="${line}"/><rect x="640" y="250" width="180" height="180" fill="#fff" stroke="${line}"/><rect x="900" y="280" width="28" height="120" fill="${teal}"/><rect x="948" y="220" width="28" height="180" fill="${teal}" opacity="0.45"/><rect x="996" y="300" width="28" height="100" fill="${line}"/>`;
}

for (const [slug, kind] of covers) {
  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="675" viewBox="0 0 1200 675" role="img">
  <rect width="1200" height="675" fill="#FAF8F5"/>
  <rect x="72" y="72" width="1056" height="531" fill="none" stroke="#E4E1DD"/>
  ${motif(kind)}
  <text x="96" y="620" fill="#165B60" font-family="Georgia, serif" font-size="28">Salesforce Insights</text>
</svg>
`;
  writeFileSync(join(root, `${slug}.svg`), svg);
}

console.log(`wrote ${covers.length} covers`);
