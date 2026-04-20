'use client';

import { BuilderComponent, useIsPreviewing } from '@builder.io/react';
import { BuilderContent as BuilderContentType } from '@builder.io/sdk';
import { BUILDER_API_KEY } from '@/lib/builder';

interface Props {
  model: string;
  content: BuilderContentType | null;
}

export default function BuilderContent({ model, content }: Props) {
  const isPreviewing = useIsPreviewing();

  if (!content && !isPreviewing) {
    return null;
  }

  return (
    <BuilderComponent
      model={model}
      content={content ?? undefined}
      apiKey={BUILDER_API_KEY}
    />
  );
}
