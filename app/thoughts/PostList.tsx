'use client';
import { useState } from 'react';
import Link from 'next/link';
import { config } from '../../site.config';
import type { ThoughtPost } from '@/lib/posts';
import styles from './PostList.module.css';
import revealStyles from '@/components/FocusReveal.module.css';

const { thoughts } = config;

const tagColors: Record<string, { background: string; color: string }> = {
  essay:     { background: 'var(--tag-essay)',     color: '#678cf1' },
  investing: { background: 'var(--tag-investing)', color: '#166534' },
  notes:     { background: 'var(--tag-notes)',     color: '#dc7e44' },
};

const filters = ['ALL', 'ESSAYS', 'NOTES', 'QUOTES'] as const;
export type PostFilter = (typeof filters)[number];

export default function PostList({ posts, activeFilter, onFilterChange }: {
  posts: ThoughtPost[];
  activeFilter: PostFilter;
  onFilterChange: (filter: PostFilter) => void;
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const query = searchQuery.toLowerCase();
  const visiblePosts = posts.filter(post => {
    const category = post.category.toUpperCase();
    const matchesFilter =
      (activeFilter === 'ALL' && category !== 'QUOTES') ||
      category === activeFilter ||
      (activeFilter === 'ESSAYS' && category === 'ESSAY');
    const matchesSearch = post.quote
      ? post.quote.text.toLowerCase().includes(query) || post.quote.attribution.toLowerCase().includes(query)
      : post.title.toLowerCase().includes(query) || post.excerpt.toLowerCase().includes(query);
    return matchesFilter && matchesSearch;
  });

  return (
    <>
      <input
        type="text"
        placeholder="Search posts..."
        value={searchQuery}
        onChange={e => setSearchQuery(e.target.value)}
        className={styles.searchInput}
        style={{
          width: '100%', border: '1px solid var(--border)', background: 'transparent',
          padding: '10px 16px', marginBottom: '24px', fontSize: thoughts.filterFontSize,
          fontFamily: 'inherit', outline: 'none', color: 'inherit',
        }}
      />

      <div style={{
        display: 'flex', flexWrap: 'wrap', gap: '12px 24px', borderBottom: '1px solid var(--border)',
        paddingBottom: '12px', marginBottom: '60px',
      }}>
        {filters.map(filter => (
          <button
            key={filter}
            aria-pressed={activeFilter === filter}
            onClick={() => onFilterChange(filter)}
            style={{
              fontSize: thoughts.filterFontSize, letterSpacing: thoughts.filterLetterSpacing,
              textTransform: 'uppercase', background: 'none', border: 'none',
              cursor: 'pointer', fontFamily: 'inherit', padding: '0 0 4px',
              color: activeFilter === filter ? 'var(--text)' : 'var(--muted)',
              fontWeight: '400',
              borderBottom: activeFilter === filter
                ? '2px solid currentColor' : '2px solid transparent',
            }}
          >
            {filter}
          </button>
        ))}
      </div>

      <div key={activeFilter} style={{ display: 'flex', flexDirection: 'column', gap: thoughts.postGap }}>
        {visiblePosts.length === 0 && (
          <p style={{ color: 'var(--muted)' }}>No posts found.</p>
        )}
        {visiblePosts.map((post, index) => {
          const isHovered = hoveredSlug === post.slug;
          const hoverColor = '#b0b0b0';
          return (
          <div
            key={post.slug}
            onMouseEnter={() => setHoveredSlug(post.slug)}
            onMouseLeave={() => setHoveredSlug(null)}
          >
            {post.quote ? (
              <figure
                className={`${styles.quote} ${revealStyles.reveal}`}
                style={{ animationDelay: `${index * 0.06}s`, fontSize: thoughts.postExcerptFontSize }}
              >
                <blockquote>{post.quote.text}</blockquote>
                {post.quote.attribution && <figcaption>{post.quote.attribution}</figcaption>}
              </figure>
            ) : (
            <Link
              className={`${styles.postLink} ${revealStyles.reveal}`}
              href={`/thoughts/${post.slug}`}
              style={{ animationDelay: `${index * 0.06}s` }}
            >
              <div>
                <div style={{
                  display: 'flex', justifyContent: 'space-between',
                  alignItems: 'flex-start', marginBottom: '8px',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                    {post.title && <span style={{
                      fontWeight: thoughts.postTitleFontWeight,
                      fontSize: thoughts.postTitleFontSize,
                      color: isHovered ? hoverColor : 'inherit',
                      transition: 'color 160ms ease',
                    }}>
                      {post.title}
                    </span>}
                    <span style={{
                      fontSize: thoughts.tagFontSize, padding: '2px 8px', borderRadius: '3px',
                      textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: '500',
                      background: tagColors[post.category]?.background,
                      color: isHovered ? hoverColor : tagColors[post.category]?.color,
                      transition: 'color 160ms ease',
                    }}>
                      {post.category}
                    </span>
                  </div>
                  <span style={{
                    color: isHovered ? hoverColor : 'var(--muted)',
                    fontSize: thoughts.postDateFontSize,
                    whiteSpace: 'nowrap',
                    marginLeft: '16px',
                    transition: 'color 160ms ease',
                  }}>
                    {post.date}
                  </span>
                </div>
                <p style={{
                  color: isHovered ? hoverColor : 'var(--muted)',
                  fontSize: thoughts.postExcerptFontSize,
                  lineHeight: '1.7',
                  transition: 'color 160ms ease',
                }}>
                  {post.excerpt}
                </p>
              </div>
            </Link>
            )}
            {/* Divider between posts — hidden after the last one */}
            {index < visiblePosts.length - 1 && (
              <hr style={{
                border: 'none',
                borderTop: '1px solid var(--border)',
                marginTop: thoughts.postGap,
              }} />
            )}
          </div>
        );
        })}
      </div>
    </>
  );
}
