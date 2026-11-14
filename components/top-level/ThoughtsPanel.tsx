'use client';

import { useState } from 'react';
import { config } from '@/site.config';
import type { ThoughtPost } from '@/lib/posts';
import PostList, { type PostFilter } from '@/app/thoughts/PostList';

const { thoughts } = config;

export default function ThoughtsPanel({ posts }: { posts: ThoughtPost[] }) {
  const [activeFilter, setActiveFilter] = useState<PostFilter>('ALL');
  const showingQuotes = activeFilter === 'QUOTES';

  return (
    <div>
      <h1
        className="page-section-title"
        style={{
          fontSize: thoughts.titleFontSize,
          fontWeight: thoughts.titleFontWeight,
          marginBottom: '12px',
        }}
      >
        {showingQuotes ? 'Quotes' : 'Writing'}
      </h1>
      <p
        style={{
          fontStyle: 'italic',
          color: 'var(--muted)',
          marginBottom: '32px',
          fontSize: thoughts.subtitleFontSize,
        }}
      >
        {showingQuotes
          ? 'A collection of quotes I found interesting.'
          : 'Long-form essays and shorter shower thoughts.'}
      </p>
      <PostList posts={posts} activeFilter={activeFilter} onFilterChange={setActiveFilter} />
    </div>
  );
}
