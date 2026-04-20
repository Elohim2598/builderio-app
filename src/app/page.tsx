import Link from 'next/link';

const features = [
  {
    icon: '⚡',
    title: 'Visual Page Builder',
    description:
      'Drag-and-drop editing with Builder.io. Non-technical users can build and publish pages without writing a single line of code.',
  },
  {
    icon: '🔌',
    title: 'Headless Architecture',
    description:
      'Content lives in Builder.io and is fetched at build-time or runtime. Swap frontends without losing your content.',
  },
  {
    icon: '🚀',
    title: 'Next.js App Router',
    description:
      'Server components, streaming, and file-based routing — the modern Next.js way, fully integrated with Builder.io SDK.',
  },
  {
    icon: '🎨',
    title: 'Tailwind CSS',
    description:
      'Utility-first styling that keeps the design consistent and makes it trivial to iterate on the visual language.',
  },
  {
    icon: '🔄',
    title: 'Real-time Preview',
    description:
      'See your content changes live inside Builder.io\'s visual editor before publishing to the world.',
  },
  {
    icon: '📐',
    title: 'Custom Components',
    description:
      'Register your own React components into Builder.io so editors can compose them visually without dev involvement.',
  },
];

const steps = [
  {
    step: '01',
    title: 'Create a Builder.io account',
    description: 'Sign up at builder.io and grab your public API key from Space Settings.',
  },
  {
    step: '02',
    title: 'Add your API key',
    description: 'Paste it into .env.local as NEXT_PUBLIC_BUILDER_API_KEY and restart the dev server.',
  },
  {
    step: '03',
    title: 'Create content models',
    description: 'In Builder.io, create a "Page" model and start designing your first page visually.',
  },
  {
    step: '04',
    title: 'Publish & preview',
    description: 'Hit publish and see your changes reflected instantly on the live site.',
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        {/* Background blobs */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-violet-700/20 blur-[120px]" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-indigo-700/15 blur-[100px]" />
          <div className="absolute top-0 right-0 w-[350px] h-[350px] rounded-full bg-sky-700/10 blur-[100px]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-6">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-violet-500/30 bg-violet-500/10 text-violet-300 text-xs font-medium tracking-wider uppercase">
            Next.js + Builder.io Integration
          </span>

          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none">
            <span className="gradient-text glow">Headless CMS</span>
            <br />
            <span className="text-white">made visual</span>
          </h1>

          <p className="max-w-2xl text-lg md:text-xl text-gray-400 leading-relaxed">
            A modern frontend starter that pairs{' '}
            <span className="text-violet-400 font-medium">Next.js 15 App Router</span> with{' '}
            <span className="text-violet-400 font-medium">Builder.io</span> — giving developers
            and content teams a shared visual workspace.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <Link
              href="/blog"
              className="px-8 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold transition-all hover:scale-105 active:scale-95"
            >
              View Blog →
            </Link>
            <a
              href="https://www.builder.io/c/docs/developers"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 rounded-xl border border-white/20 hover:border-violet-400/50 text-gray-300 hover:text-white font-semibold transition-all hover:scale-105 active:scale-95"
            >
              Builder.io Docs ↗
            </a>
          </div>

          {/* Floating badge */}
          <div className="float-anim mt-8 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-400 font-mono">
            npx create-next-app · @builder.io/react · tailwindcss
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Everything you need
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            This starter combines the best DX tools so you can focus on building great experiences, not plumbing.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="card-hover p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-violet-500/40"
            >
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="text-white font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-t border-white/10 py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Get started in 4 steps</h2>
            <p className="text-gray-400">Connect this app to your Builder.io space in minutes.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {steps.map((s) => (
              <div key={s.step} className="flex gap-5">
                <span className="text-4xl font-black text-violet-800/60 leading-none mt-1 select-none">
                  {s.step}
                </span>
                <div>
                  <h3 className="text-white font-semibold mb-1">{s.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto animated-gradient rounded-3xl p-px">
          <div className="bg-black rounded-3xl p-12 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to explore?</h2>
            <p className="text-gray-400 mb-8">
              Check out the blog section — powered entirely by Builder.io content once you add your API key.
            </p>
            <Link
              href="/blog"
              className="inline-block px-8 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold transition-all hover:scale-105 active:scale-95"
            >
              Go to Blog →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
