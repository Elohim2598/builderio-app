import { notFound } from 'next/navigation';
import Link from 'next/link';
import { BUILDER_API_KEY } from '@/lib/builder';

interface BlogPostData {
  title?: string;
  excerpt?: string;
  coverImage?: string;
  publishedAt?: string;
  tag?: string;
  body?: string;
}

interface BlogPost {
  id: string;
  name: string;
  data: BlogPostData;
}

async function getPost(slug: string): Promise<BlogPost | null> {
  if (!BUILDER_API_KEY || BUILDER_API_KEY === 'your_builder_api_key_here') {
    return null;
  }

  try {
    const res = await fetch(
      `https://cdn.builder.io/api/v3/content/blog-post?apiKey=${BUILDER_API_KEY}&query.id=${slug}&limit=1`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return null;
    const data = await res.json();
    return data.results?.[0] ?? null;
  } catch {
    return null;
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);

  if (!post) {
    // Show a nice placeholder for demo slugs
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-violet-500/10 border border-violet-500/30 text-3xl mb-6">
          📄
        </div>
        <h1 className="text-3xl font-bold text-white mb-4">Content lives in Builder.io</h1>
        <p className="text-gray-400 mb-8 leading-relaxed">
          This page would render the full blog post fetched from your Builder.io space.
          Add your <code className="font-mono text-sm bg-white/10 px-1.5 py-0.5 rounded">NEXT_PUBLIC_BUILDER_API_KEY</code> to{' '}
          <code className="font-mono text-sm bg-white/10 px-1.5 py-0.5 rounded">.env.local</code> and create a{' '}
          <strong className="text-white">blog-post</strong> content model in Builder.io to see real content here.
        </p>
        <Link
          href="/blog"
          className="inline-block px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold transition-colors"
        >
          ← Back to Blog
        </Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto px-6 py-16">
      {/* Back link */}
      <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-violet-400 transition-colors mb-10">
        ← Back to Blog
      </Link>

      {/* Tag & date */}
      <div className="flex items-center gap-3 mb-4">
        {post.data.tag && (
          <span className="text-xs text-violet-400 font-medium uppercase tracking-wider">
            {post.data.tag}
          </span>
        )}
        {post.data.publishedAt && (
          <>
            <span className="text-gray-700">·</span>
            <span className="text-xs text-gray-500">
              {new Date(post.data.publishedAt).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
          </>
        )}
      </div>

      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mb-6">
        {post.data.title ?? post.name}
      </h1>

      {/* Excerpt */}
      {post.data.excerpt && (
        <p className="text-xl text-gray-400 leading-relaxed mb-10 border-l-4 border-violet-700 pl-5">
          {post.data.excerpt}
        </p>
      )}

      {/* Cover image */}
      {post.data.coverImage && (
        <div className="rounded-2xl overflow-hidden mb-10 aspect-video">
          <img
            src={post.data.coverImage}
            alt={post.data.title ?? 'Cover'}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Body */}
      {post.data.body && (
        <div
          className="prose prose-invert prose-violet max-w-none"
          dangerouslySetInnerHTML={{ __html: post.data.body }}
        />
      )}
    </article>
  );
}
