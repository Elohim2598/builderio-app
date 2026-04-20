import Link from 'next/link';
import { BUILDER_API_KEY } from '@/lib/builder';

interface BlogPost {
  id: string;
  name: string;
  data: {
    title?: string;
    excerpt?: string;
    coverImage?: string;
    publishedAt?: string;
    tag?: string;
  };
  lastUpdated?: number;
}

async function getBlogPosts(): Promise<BlogPost[]> {
  if (!BUILDER_API_KEY || BUILDER_API_KEY === 'your_builder_api_key_here') {
    return [];
  }

  try {
    const res = await fetch(
      `https://cdn.builder.io/api/v3/content/blog-post?apiKey=${BUILDER_API_KEY}&limit=20&includeUnpublished=false`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return data.results ?? [];
  } catch {
    return [];
  }
}

const DEMO_POSTS = [
  {
    id: 'demo-1',
    slug: 'demo-1',
    title: 'Getting Started with Builder.io',
    excerpt: 'Learn how to integrate Builder.io into your Next.js project and start building visual content experiences.',
    tag: 'Tutorial',
    date: 'Apr 15, 2026',
    readTime: '5 min read',
  },
  {
    id: 'demo-2',
    slug: 'demo-2',
    title: 'Headless CMS Architecture Explained',
    excerpt: 'What is headless CMS and why it matters for modern web development. A deep dive into the architecture.',
    tag: 'Architecture',
    date: 'Apr 10, 2026',
    readTime: '8 min read',
  },
  {
    id: 'demo-3',
    slug: 'demo-3',
    title: 'Registering Custom Components in Builder.io',
    excerpt: 'Extend the Builder.io visual editor with your own React components so your team can compose them drag-and-drop.',
    tag: 'Advanced',
    date: 'Apr 5, 2026',
    readTime: '6 min read',
  },
];

export default async function BlogPage() {
  const posts = await getBlogPosts();
  const hasRealPosts = posts.length > 0;

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-12">
        <span className="inline-block px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-medium uppercase tracking-wider mb-4">
          Builder.io Content Model
        </span>
        <h1 className="text-4xl md:text-5xl font-black text-white mb-4">Blog</h1>
        <p className="text-gray-400 text-lg max-w-xl">
          {hasRealPosts
            ? 'Articles pulled live from your Builder.io space.'
            : 'Demo posts shown — add your Builder.io API key to display real content.'}
        </p>
      </div>

      {/* API key notice */}
      {!hasRealPosts && (
        <div className="mb-10 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-sm flex items-start gap-3">
          <span className="text-lg">⚠️</span>
          <div>
            <strong className="font-semibold">No API key detected.</strong> Open{' '}
            <code className="font-mono text-xs bg-amber-500/20 px-1 py-0.5 rounded">.env.local</code> and set{' '}
            <code className="font-mono text-xs bg-amber-500/20 px-1 py-0.5 rounded">NEXT_PUBLIC_BUILDER_API_KEY</code> to
            connect to your Builder.io space. Showing demo posts below.
          </div>
        </div>
      )}

      {/* Posts grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {hasRealPosts
          ? posts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.id}`}
                className="card-hover group block rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-violet-500/40"
              >
                {post.data.coverImage && (
                  <div className="aspect-video overflow-hidden">
                    <img
                      src={post.data.coverImage}
                      alt={post.data.title ?? 'Post cover'}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                )}
                <div className="p-6">
                  {post.data.tag && (
                    <span className="text-xs text-violet-400 font-medium uppercase tracking-wider">
                      {post.data.tag}
                    </span>
                  )}
                  <h2 className="text-white font-semibold text-lg mt-2 mb-2 line-clamp-2 group-hover:text-violet-300 transition-colors">
                    {post.data.title ?? post.name}
                  </h2>
                  {post.data.excerpt && (
                    <p className="text-gray-400 text-sm line-clamp-3 leading-relaxed">{post.data.excerpt}</p>
                  )}
                  <p className="text-gray-600 text-xs mt-4">
                    {post.data.publishedAt
                      ? new Date(post.data.publishedAt).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })
                      : post.lastUpdated
                      ? new Date(post.lastUpdated).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })
                      : ''}
                  </p>
                </div>
              </Link>
            ))
          : DEMO_POSTS.map((post) => (
              <div
                key={post.id}
                className="card-hover relative block rounded-2xl overflow-hidden bg-white/5 border border-white/10"
              >
                {/* Demo shimmer cover */}
                <div className="aspect-video animated-gradient opacity-30" />
                <div className="p-6">
                  <span className="text-xs text-violet-400 font-medium uppercase tracking-wider">{post.tag}</span>
                  <h2 className="text-white font-semibold text-lg mt-2 mb-2 line-clamp-2">{post.title}</h2>
                  <p className="text-gray-400 text-sm line-clamp-3 leading-relaxed">{post.excerpt}</p>
                  <div className="flex items-center gap-3 mt-4">
                    <span className="text-gray-600 text-xs">{post.date}</span>
                    <span className="text-gray-700 text-xs">·</span>
                    <span className="text-gray-600 text-xs">{post.readTime}</span>
                  </div>
                </div>
                <span className="absolute top-3 right-3 px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 text-xs font-medium">
                  Demo
                </span>
              </div>
            ))}
      </div>
    </div>
  );
}
