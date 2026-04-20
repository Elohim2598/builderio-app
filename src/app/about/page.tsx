import Link from 'next/link';

const techStack = [
  { name: 'Next.js 15', description: 'React framework with App Router, server components, and streaming', href: 'https://nextjs.org' },
  { name: 'Builder.io', description: 'Visual headless CMS — drag-and-drop page builder with API-first content delivery', href: 'https://www.builder.io' },
  { name: 'Tailwind CSS', description: 'Utility-first CSS framework for rapid, consistent UI development', href: 'https://tailwindcss.com' },
  { name: 'TypeScript', description: 'Typed JavaScript for safer, more maintainable code at scale', href: 'https://www.typescriptlang.org' },
  { name: '@builder.io/react', description: 'Official Builder.io React SDK — renders CMS content and enables live preview', href: 'https://www.npmjs.com/package/@builder.io/react' },
];

const concepts = [
  {
    title: 'Headless CMS',
    body: 'A headless CMS stores and delivers content via API, decoupled from any specific frontend. Unlike traditional CMS platforms (WordPress, Drupal), there is no built-in theme layer — you fetch content via REST or GraphQL and render it however you want.',
  },
  {
    title: 'Visual Editing',
    body: 'Builder.io sits on top of the headless model and adds a visual drag-and-drop editor. Editors work within a live preview of your actual site, composing pages from your registered React components — bridging the gap between developers and content teams.',
  },
  {
    title: 'Content Models',
    body: 'In Builder.io you define "models" — schemas that describe your content types (pages, blog posts, banners). Each model maps to an API endpoint. This app uses a "page" model for general pages and a "blog-post" model for articles.',
  },
  {
    title: 'Server Components & ISR',
    body: 'Pages fetch Builder.io content server-side using Next.js server components. ISR (Incremental Static Regeneration) means pages are statically cached and revalidated in the background, giving you static performance with dynamic freshness.',
  },
];

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-16">
        <span className="inline-block px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-medium uppercase tracking-wider mb-4">
          About this project
        </span>
        <h1 className="text-4xl md:text-5xl font-black text-white mb-6">
          What is this?
        </h1>
        <p className="text-gray-400 text-lg leading-relaxed max-w-2xl">
          A learning project that integrates <span className="text-white font-medium">Next.js 15</span> with{' '}
          <span className="text-white font-medium">Builder.io</span> — demonstrating how a headless CMS
          plugs into a modern React frontend. Built to explore the tooling, understand the architecture,
          and have something concrete to talk about.
        </p>
      </div>

      {/* Concepts */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white mb-8">Core concepts</h2>
        <div className="space-y-6">
          {concepts.map((c) => (
            <div key={c.title} className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <h3 className="text-white font-semibold text-lg mb-2">{c.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech stack */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white mb-8">Tech stack</h2>
        <div className="divide-y divide-white/10 rounded-2xl border border-white/10 overflow-hidden">
          {techStack.map((t) => (
            <a
              key={t.name}
              href={t.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-6 p-5 bg-white/5 hover:bg-violet-500/10 transition-colors group"
            >
              <div className="flex-1">
                <span className="text-white font-medium group-hover:text-violet-300 transition-colors">
                  {t.name}
                </span>
                <p className="text-gray-400 text-sm mt-0.5 leading-relaxed">{t.description}</p>
              </div>
              <span className="text-gray-600 group-hover:text-violet-400 transition-colors mt-0.5">↗</span>
            </a>
          ))}
        </div>
      </section>

      {/* How Builder fits */}
      <section className="mb-20 p-8 rounded-3xl bg-gradient-to-br from-violet-900/30 to-indigo-900/20 border border-violet-700/30">
        <h2 className="text-2xl font-bold text-white mb-4">How Builder.io fits in</h2>
        <ol className="space-y-4 text-gray-300 text-sm leading-relaxed list-none">
          {[
            'You create content models in Builder.io (e.g. "page", "blog-post").',
            'Editors build pages visually using registered React components.',
            'This Next.js app fetches that content from the Builder.io Content Delivery API.',
            'Pages are rendered server-side and cached via ISR for fast global delivery.',
            'Builder\'s visual editor connects to your local or production URL for live preview.',
          ].map((step, i) => (
            <li key={i} className="flex gap-4">
              <span className="flex-none w-6 h-6 rounded-full bg-violet-700/50 border border-violet-600/50 text-violet-300 text-xs font-bold flex items-center justify-center mt-0.5">
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* CTA */}
      <div className="text-center">
        <Link
          href="/blog"
          className="inline-block px-8 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold transition-all hover:scale-105 active:scale-95"
        >
          See the blog →
        </Link>
      </div>
    </div>
  );
}
