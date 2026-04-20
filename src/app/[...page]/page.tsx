import { notFound } from 'next/navigation';
import { builder } from '@builder.io/sdk';
import BuilderContent from '@/components/BuilderContent';
import { BUILDER_API_KEY } from '@/lib/builder';

builder.init(BUILDER_API_KEY);

interface PageProps {
  params: Promise<{ page: string[] }>;
}

export async function generateStaticParams() {
  return [];
}

export default async function CatchAllPage({ params }: PageProps) {
  const { page } = await params;
  const urlPath = '/' + page.join('/');

  let content = null;

  if (BUILDER_API_KEY && BUILDER_API_KEY !== 'your_builder_api_key_here') {
    content = await builder
      .get('page', {
        userAttributes: { urlPath },
        options: { includeUnpublished: false },
      })
      .toPromise();
  }

  if (!content) {
    notFound();
  }

  return (
    <div className="min-h-screen">
      <BuilderContent model="page" content={content} />
    </div>
  );
}
