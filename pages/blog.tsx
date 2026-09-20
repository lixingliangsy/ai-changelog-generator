import Head from 'next/head'

import { buildFaqJsonLd, buildHowToJsonLd } from '../lib/schema'

const NAME = "Changelog AI"

const faqs = [
  {
    "question": "What does Changelog AI do?",
    "answer": "It converts raw git commits or release notes into a clean, grouped changelog — feature, fix, improvement — that you can publish to a release page, an in-app notice, or GitHub releases."
  },
  {
    "question": "Does it follow Keep a Changelog?",
    "answer": "The output follows the human-first principle behind Keep a Changelog: grouped, readable changes instead of a raw commit dump. Version labels stay yours to set."
  },
  {
    "question": "Do I need an OpenAPI spec or a specific commit format?",
    "answer": "No. It works from raw commits or existing release notes. Conventional Commits help the grouping, but they are not required."
  },
  {
    "question": "Can it publish directly to GitHub Releases?",
    "answer": "It produces the changelog text. You paste it into wherever you publish releases, after a read-through."
  },
  {
    "question": "How is this different from dumping the git log?",
    "answer": "A commit log is a build artifact. This groups the changes by type and rewrites them in language a user can understand, which is the difference between a changelog and a log."
  },
  {
    "question": "What are the limits?",
    "answer": "It can only work with what you give it. Vague or truncated commit messages produce vague notes, and it does not verify that a change is actually complete."
  }
] as { question: string; answer: string }[]

const howToBlocks = [
  {
    "name": "Turn commits into a changelog with Changelog AI",
    "steps": [
      {
        "name": "Paste the commits",
        "text": "Provide the raw commits or release notes for the release you are shipping."
      },
      {
        "name": "Generate the groups",
        "text": "Review how changes landed under feature, fix, and improvement."
      },
      {
        "name": "Edit for the reader",
        "text": "Rewrite internal shorthand into language a user would understand."
      },
      {
        "name": "Publish",
        "text": "Paste the result into your release page, in-app notice, or GitHub release."
      }
    ]
  }
] as { name: string; steps: { name: string; text: string }[] }[]

const posts = [
  { title: "What is Changelog AI — and when to use it", type: "HowTo", desc: "What a grouped changelog is for, and the signs your release notes need one." },
  { title: "How to write release notes in 10 minutes", type: "HowTo", desc: "Paste commits, generate groups, edit for readers, publish." },
  { title: "What is Common changelog mistakes (and how to avoid them)?", type: "FAQPage", desc: "Shipping raw commit spam, grouping everything as a fix, and writing for engineers only." },
  { title: "How does Generated changelogs compare to hand-written release notes?", type: "Article", desc: "Where automation is enough and where a human pass still matters." },
] as { title: string; type: string; desc: string }[]

const glance = [
  "Input: raw git commits or existing release notes",
  "Output: a grouped changelog — feature, fix, improvement — for release pages or in-app notices",
  "Best for: teams publishing release notes without rewriting commit messages by hand",
  "Limits: it rewrites what you paste — vague commits produce vague notes",
]

const articlesJsonLd = posts
  .filter((p) => p.type === 'Article')
  .map((p) => ({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: p.title,
    description: p.desc,
    inLanguage: 'en',
    author: { '@type': 'Organization', name: NAME },
    publisher: { '@type': 'Organization', name: NAME },
    about: NAME,
  }))

export default function Page() {
  return (
    <>
      <Head>
        <link rel="canonical" href="https://ai-changelog-generator.lxsaihub.com/blog" />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildFaqJsonLd(faqs)) }}
        />
        {howToBlocks.map((block, i) => (
          <script
            key={`howto-${i}`}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(buildHowToJsonLd(block.name, block.steps)),
            }}
          />
        ))}
        {articlesJsonLd.map((a, i) => (
          <script
            key={`article-${i}`}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(a) }}
          />
        ))}

        <title>{NAME} — Blog</title>
        <meta name="description" content={{NAME} + ' — definitional and how-to posts, with the honest limits.'} />
      </Head>
      <div className="min-h-screen bg-slate-50 text-slate-800">
        <header className="border-b border-slate-200 bg-white">
          <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
            <a href="/" className="font-bold text-slate-900">{NAME}</a>
            <nav className="hidden md:flex gap-6 text-sm font-semibold text-slate-500">
              <a href="/use-cases" className="hover:text-slate-900">Use cases</a>
              <a href="/integrations" className="hover:text-slate-900">Integrations</a>
              <a href="/how-it-works" className="hover:text-slate-900">How it works</a>
              <a href="/security" className="hover:text-slate-900">Security</a>
              <a href="/blog" className="hover:text-slate-900">Blog</a>
            </nav>
          </div>
        </header>
        <main className="max-w-3xl mx-auto px-6 py-14">
          <h1 className="text-3xl font-bold text-slate-900">Blog</h1>
          <p className="mt-3 text-slate-600">Grouped changelogs from raw commits or release notes — feature, fix, improvement.</p>

          <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">What does {NAME} include at a glance?</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600 list-disc pl-5">
              {glance.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </section>

          <h2 className="text-2xl font-bold mt-12 text-slate-900">What do people ask about {NAME}?</h2>
          <div className="mt-4 space-y-3">
            {faqs.map((f) => (
              <details key={f.question} className="rounded-xl border border-slate-200 bg-white p-4">
                <summary className="font-semibold cursor-pointer text-slate-900">{f.question}</summary>
                <p className="mt-2 text-sm text-slate-600">{f.answer}</p>
              </details>
            ))}
          </div>

          <h2 className="text-2xl font-bold mt-12 mb-2 text-slate-900">Which deep-dives should you read first?</h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            {posts.map((p) => (
              <article key={p.title} className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="text-xs font-semibold text-indigo-600 mb-1">{p.type}</div>
                <h3 className="font-semibold text-slate-900">{p.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{p.desc}</p>
              </article>
            ))}
          </div>
        </main>
        <footer className="border-t border-slate-200 bg-white">
          <div className="max-w-5xl mx-auto px-6 py-8 text-sm text-slate-500 flex flex-wrap gap-6">
            <a href="/security" className="hover:text-slate-900">Security</a>
            <a href="/use-cases" className="hover:text-slate-900">Use cases</a>
            <a href="/integrations" className="hover:text-slate-900">Integrations</a>
            <a href="/how-it-works" className="hover:text-slate-900">How it works</a>
            <a href="/blog" className="hover:text-slate-900">Blog</a>
          </div>
        </footer>
      </div>
    </>
  )
}
