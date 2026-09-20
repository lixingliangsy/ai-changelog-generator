export interface InputField {
  key: string
  label: string
  type: 'input' | 'textarea' | 'select'
  placeholder?: string
  options?: string[]
}

export const PRODUCT = {
  priceMonthly: 29,
  priceYearly: 290,
  name: "Changelog AI",
  slug: "ai-changelog-generator",
  productId: "PROD_0ylLyslgGFnhTCvS5Vt1ec",
  yearlyProductId: "PROD_1L1Sjb8feE58QrjZIYikh5",
  checkoutUrl: "/api/checkout",
  tagline: "Turn your commits into release notes users actually read",
  description: "AI that converts raw git commits or release notes into clean, grouped changelogs \u2014 ready for your release page, in-app notice, or GitHub release.",
  toolTitle: "Generate your changelog",
  resultLabel: "Your changelog",
  ctaLabel: "Generate changelog",
  features: [
  "Auto-groups commits by feature, fix, improvement",
  "Multiple output formats (Markdown, plain text, HTML)",
  "Tone presets for developers or customers",
  "Version labels with clean headings"
],
  inputs: [
  {
    "key": "commits",
    "label": "Recent commits or notes",
    "type": "textarea",
    "placeholder": "e.g. feat: add dark mode; fix: login crash on Safari; docs: update README"
  },
  {
    "key": "format",
    "label": "Format",
    "type": "select",
    "options": [
      "Markdown",
      "Plain text",
      "HTML"
    ]
  },
  {
    "key": "tone",
    "label": "Tone",
    "type": "select",
    "options": [
      "Developer",
      "Customer-friendly",
      "Formal"
    ]
  },
  {
    "key": "version",
    "label": "Version label",
    "type": "input",
    "placeholder": "e.g. v2.4.0 (optional)"
  }
] as InputField[],
  definitionLead: "Changelog AI converts raw git commits or release notes into clean, grouped changelogs (feature / fix / improvement) for release pages, in-app notices, or GitHub releases — aligned with Keep a Changelog human-first principles.",
  geoFaq: [
    { q: "What is Changelog AI?", a: "A tool that turns commits/release notes into grouped changelogs for release channels." },
    { q: "How does it group?", a: "Auto-groups by feature, fix, and improvement." },
    { q: "Formats?", a: "Markdown, plain text, and HTML." },
    { q: "Tone presets?", a: "Write for developers or customers from the same commits." },
    { q: "Is it Keep a Changelog compatible?", a: "Structured for humans with version labels — you still choose what is notable." },
    { q: "Guarantee?", a: "No. Decision-support — review before publish." },
  ],
  systemPrompt: "You are a release-notes writer. Read the provided commits or notes and produce a clean changelog grouped under Feature, Improvement, and Fix. Use the requested tone and output format. Do not invent changes not implied by the input. Output only the changelog.",
  pricing: [
  {
    "tier": "Free",
    "price": "$0",
    "desc": "3 changelogs/day, Markdown, developer tone"
  },
  {
    "tier": "Starter",
    "price": "$29/mo",
    "desc": "Unlimited changelogs, all formats & tones, version history"
  },
  {
    "tier": "Pro",
    "price": "$59/mo",
    "desc": "Unlimited, HTML export, team presets, API access"
  }
],
  mock: (inputs: Record<string, string>): string => {
  const commits = inputs['commits'] || 'your recent commits'
  const format = inputs['format'] || 'Markdown'
  const tone = inputs['tone'] || 'Developer'
  const version = inputs['version'] || 'Unreleased'
  return `# Changelog — ${version}

## Feature
- Generated from: ${commits}

## Improvement
- (auto-detected when present)

## Fix
- (auto-detected when present)

---
(Tone: ${tone} | Format: ${format} | This is a mock demo. Add OPENAI_API_KEY for real generation.)`
}
}
