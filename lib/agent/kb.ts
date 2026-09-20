import type { KbEntry } from "../support-kit/types";
export type { KbEntry };

export const KB: KbEntry[] = [
  {
    id: "what",
    title: "What Changelog AI does",
    keywords: ["Changelog AI", "ai-changelog-generator", "what", "product", "about", "Turn your commits into release notes users actually read"],
    body: "Turn your commits into release notes users actually read. Changelog AI converts raw git commits or release notes into clean, grouped changelogs (feature / fix / improvement) for release pages, in-app notices, or GitHub releases — aligned with Keep a Changelog human-first principles.",
    source: "Changelog AI product definition",
    tags: [],
  },
  {
    id: "features",
    title: "Changelog AI features",
    keywords: ["features", "feature", "can", "does", "Auto-groups commits by feature, fix, improvement", "Multiple output formats (Markdown, plain text, HTML)", "Tone presets for developers or customers", "Version labels with clean headings"],
    body: "Changelog AI includes: Auto-groups commits by feature, fix, improvement; Multiple output formats (Markdown, plain text, HTML); Tone presets for developers or customers; Version labels with clean headings. It does not add capabilities that are not listed here.",
    source: "Changelog AI feature list",
    tags: [],
  },
  {
    id: "pricing",
    title: "Changelog AI pricing",
    keywords: ["price", "pricing", "plan", "cost", "billing", "subscription", "monthly", "yearly"],
    body: "Listed prices for Changelog AI: $29/month and $290/year. Checkout uses the in-app checkout route. This assistant cannot change a subscription or issue a refund.",
    source: "Changelog AI pricing fields",
    tags: [],
  },
  {
    id: "howto",
    title: "How to use Changelog AI",
    keywords: ["how", "start", "use", "tool", "run", "Generate your changelog"],
    body: "Open Changelog AI and use Generate your changelog. The form asks for: Recent commits or notes; Format; Tone; Version label.",
    source: "Changelog AI tool fields",
    tags: [],
  },
  {
    id: "faq-1",
    title: "What is Changelog AI?",
    keywords: ["What", "is", "Changelog", "AI?"],
    body: "A tool that turns commits/release notes into grouped changelogs for release channels.",
    source: "Changelog AI FAQ",
    tags: [],
  },
  {
    id: "faq-2",
    title: "How does it group?",
    keywords: ["How", "does", "it", "group?"],
    body: "Auto-groups by feature, fix, and improvement.",
    source: "Changelog AI FAQ",
    tags: [],
  },
  {
    id: "faq-3",
    title: "Formats?",
    keywords: ["Formats?"],
    body: "Markdown, plain text, and HTML.",
    source: "Changelog AI FAQ",
    tags: [],
  },
  {
    id: "honesty",
    title: "What this assistant will not claim",
    keywords: ["legal", "advice", "guarantee", "demo", "human", "refund", "support"],
    body: "Answers about Changelog AI are decision support only, not legal, tax, accessibility-certification, or compliance sign-off. This assistant does not invent integrations, SSO, CSV export, or Slack connections unless they are already in the product description. If live AI is unavailable, the product must not pretend a demo result is live. Say you want a human and leave an email if you need a person.",
    source: "Changelog AI support policy",
    tags: ["compliance"],
  },
];

function normalize(s: string): string {
  return (s || "").toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ");
}
function toWords(s: string): string[] {
  return normalize(s).split(/\s+/).map((w) => w.trim()).filter(Boolean);
}
function cjkBigrams(s: string): string[] {
  const grams: string[] = [];
  const han = /[\u4e00-\u9fff]/;
  for (const w of toWords(s)) {
    if (han.test(w) && w.length >= 2) {
      for (let i = 0; i < w.length - 1; i++) grams.push(w.slice(i, i + 2));
    }
  }
  return grams;
}
function scoreEntry(entry: KbEntry, query: string): number {
  const q = normalize(query);
  const qWords = new Set(toWords(q));
  const qGrams = new Set(cjkBigrams(q));
  let s = 0;
  for (const kw of entry.keywords) {
    const k = kw.toLowerCase();
    if (q.includes(k)) s += 3;
  }
  for (const tw of toWords(entry.title)) {
    if (qWords.has(tw)) s += 2;
  }
  const idx = normalize(entry.keywords.join(" ") + " " + entry.title + " " + entry.body.slice(0, 400));
  for (const g of qGrams) if (idx.includes(g)) s += 0.5;
  return s;
}

export interface RetrieveResult {
  entries: KbEntry[];
  topScore: number;
}

export function retrieve(query: string, topK = 4, entries: KbEntry[] = KB): RetrieveResult {
  const scored = entries
    .map((e) => ({ e, s: scoreEntry(e, query) }))
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, topK);
  return { entries: scored.map((x) => x.e), topScore: scored.length ? scored[0].s : 0 };
}

export function isComplianceRelated(entries: KbEntry[]): boolean {
  return entries.some((e) => e.tags.includes("compliance"));
}
