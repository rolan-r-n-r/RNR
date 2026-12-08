import React, { useState, useEffect, useMemo } from 'react';
import styled, { keyframes } from 'styled-components';
import { m } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Container, Button, RegisterRow } from '../components/layout/primitives';
import { surfaceBoxHover } from '../styles/surfaces';
import SEO from '../components/SEO';
import { formatPostDate, type BlogPost } from '../utils/devto';
import { useDevtoPosts } from '../hooks/useDevtoPosts';
import { ExternalSVG, ArrowUpRightSVG } from '../components/icons';
import { BLOG_INTRO, SITE_URL } from '../utils/site';
import { ROUTES } from '../utils/routes';
import BlogCard from '../components/BlogCard';

/* ─── Layout ──────────────────────────────────────────────────────────────── */

const PageWrapper = styled.div`
  padding-top: calc(var(--nav-height) + var(--spacing-8));
  padding-bottom: var(--spacing-20);
  min-height: 100vh;

  @media (max-width: 768px) {
    padding-top: calc(var(--nav-height) + var(--spacing-6));
    padding-bottom: var(--spacing-16);
  }
`;

const HeroRow = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--spacing-8);
  padding: var(--spacing-4) 0 var(--spacing-10);
  border-bottom: 1px solid var(--border-default);
  margin-bottom: var(--spacing-6);

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-4);
    padding: var(--spacing-2) 0 var(--spacing-8);
  }
`;

const HeroLeft = styled(m.div)`
  min-width: 0;
`;

const PageLabel = styled.p`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  font-weight: var(--font-medium);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--accent-text);
  margin-bottom: var(--spacing-3);

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    background: var(--accent-primary);
    flex-shrink: 0;
  }
`;

const PageTitle = styled(m.h1)`
  font-family: var(--font-display);
  font-size: clamp(2.4rem, 1.4rem + 3.4vw, 4.4rem);
  font-weight: var(--font-semibold);
  font-stretch: 104%;
  color: var(--text-primary);
  letter-spacing: var(--tracking-tighter);
  line-height: var(--leading-none);
  margin-bottom: var(--spacing-4);
`;

const PageSubtitle = styled(m.p)`
  font-size: var(--text-lg);
  color: var(--text-secondary);
  max-width: 52ch;
  line-height: var(--leading-relaxed);

  @media (max-width: 640px) {
    font-size: var(--text-base);
  }
`;

const HeroRight = styled(m.div)`
  flex-shrink: 0;
`;

const DevToLink = styled(Button)`
  svg { width: 14px; height: 14px; opacity: 0.8; transition: opacity var(--transition-fast); }

  &:hover svg { opacity: 1; }
`;

/* ─── Filter & search bar ─────────────────────────────────────────────────── */

const FilterRow = styled(m.div)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--spacing-4);
  padding-bottom: var(--spacing-6);
  margin-bottom: var(--spacing-10);
  border-bottom: 1px solid var(--border-default);
  max-width: 100%;
`;

const FilterControls = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-6);
  flex-wrap: wrap;
  flex: 1 1 auto;
  min-width: 0;

  @media (max-width: 768px) {
    flex: 1 1 100%;
    width: 100%;
    flex-direction: column;
    align-items: stretch;
    gap: var(--spacing-3);
  }
`;

const FilterBar = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--spacing-1) var(--spacing-3);
  max-width: 100%;

  @media (max-width: 640px) {
    width: 100%;
    gap: var(--spacing-1) var(--spacing-2);
  }
`;

const FilterTab = styled.button<{ $active: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-2) var(--spacing-2);
  min-width: 44px;
  min-height: 44px;
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  letter-spacing: var(--tracking-wider);
  text-transform: uppercase;
  font-weight: ${props => (props.$active ? 'var(--font-semibold)' : 'var(--font-normal)')};
  cursor: pointer;
  white-space: nowrap;
  background: transparent;
  border: none;
  border-bottom: 2px solid ${props => (props.$active ? 'var(--accent-primary)' : 'transparent')};
  color: ${props => (props.$active ? 'var(--text-primary)' : 'var(--text-muted)')};
  transition: color var(--transition-fast), border-color var(--transition-fast);

  &:hover {
    color: var(--text-primary);
  }
`;

const SearchInput = styled.input`
  min-height: 42px;
  min-width: 220px;
  flex: 1 1 220px;
  max-width: 280px;
  padding: 0 var(--spacing-3);
  border-radius: var(--radius-xs);
  border: 1px solid var(--input-border);
  background: var(--input-bg);
  font-size: max(1rem, 0.875rem);
  color: var(--text-primary);

  &::placeholder { color: var(--text-muted); }

  &:focus {
    border-color: var(--accent-primary);
  }

  &:focus-visible {
    outline: 2px solid var(--focus-ring);
    outline-offset: 2px;
  }

  @media (max-width: 768px) {
    flex: none;
    width: 100%;
    max-width: none;
  }
`;

const PostCount = styled.p`
  font-size: var(--text-xs);
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  flex-shrink: 0;
`;

/* ─── Featured editorial article ──────────────────────────────────────────── */

const SectionLabelHeading = styled.h2`
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  font-weight: var(--font-semibold);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--text-muted);
  margin-bottom: var(--spacing-4);
`;

const FeaturedSection = styled.section`
  margin-bottom: var(--spacing-12);
`;

const FeaturedArticleCard = styled.a`
  background: var(--surface-bg);
  border: 1px solid var(--border-default);
  border-top: 2px solid var(--accent-primary);
  border-radius: var(--radius-xs);
  ${surfaceBoxHover}
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  gap: var(--spacing-8);
  padding: var(--spacing-8);
  text-decoration: none;
  align-items: center;

  &:hover {
    border-color: var(--text-primary);
    border-top-color: var(--accent-primary);
  }

  &:hover .featured-title { color: var(--accent-text); }
  &:hover .featured-arrow { color: var(--accent-text); transform: translate(2px, -2px); }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: var(--spacing-5);
    padding: var(--spacing-5);
  }
`;

const FeaturedArticleBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
  min-width: 0;
`;

const FeaturedMeta = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--spacing-3);
  font-size: var(--text-xs);
  font-family: var(--font-mono);
  color: var(--text-muted);
`;

const FeaturedTag = styled.span`
  font-size: var(--text-2xs);
  color: var(--accent-text);
`;

const FeaturedArticleTitle = styled.h2`
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 1.2rem + 1.1vw, 2.15rem);
  font-weight: var(--font-semibold);
  font-stretch: 98%;
  color: var(--text-primary);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-tight);
  transition: color var(--transition-fast);
`;

const FeaturedArticleExcerpt = styled.p`
  font-size: var(--text-sm);
  color: var(--text-secondary);
  line-height: var(--leading-relaxed);
  max-width: 60ch;
`;

const FeaturedReadMore = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  letter-spacing: var(--tracking-wider);
  text-transform: uppercase;
  font-weight: var(--font-semibold);
  color: var(--accent-text);
  margin-top: var(--spacing-2);

  .featured-arrow {
    transition: transform var(--transition-fast), color var(--transition-fast);
  }
`;

const FeaturedCover = styled.div`
  width: 100%;
  aspect-ratio: 21 / 9;
  border-radius: var(--radius-xs);
  overflow: hidden;
  background: var(--bg-secondary);
  border: 1px solid var(--border-default);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  @media (max-width: 768px) {
    order: -1;
  }
`;

/* ─── Post list ───────────────────────────────────────────────────────────── */

const postListFadeIn = keyframes`
  from { opacity: 0.7; transform: translateY(3px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const PostList = styled.div`
  min-height: 240px;
  border-top: 1px solid var(--border-default);
  animation: ${postListFadeIn} 0.15s cubic-bezier(0.22, 1, 0.36, 1);
`;

const shimmer = keyframes`
  0%   { opacity: 0.45; }
  50%  { opacity: 0.85; }
  100% { opacity: 0.45; }
`;

const SkeletonRow = styled.div`
  display: grid;
  grid-template-columns: 1fr var(--blog-thumb-w);
  gap: var(--spacing-6);
  padding: var(--spacing-6) 0;
  border-bottom: 1px solid var(--border-default);

  @media (max-width: 640px) { grid-template-columns: 1fr; }
`;

const SkeletonLines = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
`;

const SkeletonLine = styled.div<{ $w?: string; $h?: string }>`
  height: ${p => p.$h ?? '14px'};
  width: ${p => p.$w ?? '100%'};
  background: var(--bg-secondary);
  border-radius: var(--radius-xs);
  animation: ${shimmer} 1.6s ease-in-out infinite;
`;

const SkeletonThumb = styled.div`
  width: var(--blog-thumb-w);
  height: var(--blog-thumb-h);
  border-radius: var(--radius-xs);
  background: var(--bg-secondary);
  animation: ${shimmer} 1.6s ease-in-out infinite;

  @media (max-width: 640px) { display: none; }
`;

function SkeletonRowBlock() {
  return (
    <SkeletonRow>
      <SkeletonLines>
        <SkeletonLine $w="80px" $h="10px" />
        <SkeletonLine $w="75%" $h="18px" />
        <SkeletonLine $w="55%" $h="18px" />
        <SkeletonLine $w="90%" $h="13px" />
      </SkeletonLines>
      <SkeletonThumb />
    </SkeletonRow>
  );
}

/* ─── States ──────────────────────────────────────────────────────────────── */

const StateBox = styled(m.div)`
  padding: var(--spacing-20) 0;
  text-align: center;
`;

const StateTitle = styled.p`
  font-family: var(--font-display);
  font-size: var(--text-2xl);
  font-weight: var(--font-semibold);
  color: var(--text-primary);
  margin-bottom: var(--spacing-2);
`;

const StateBody = styled.p`
  font-size: var(--text-sm);
  color: var(--text-secondary);
  margin-bottom: var(--spacing-6);
`;

const StateLink = styled.a`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  color: var(--accent-text);
  text-decoration: none;
  transition: opacity var(--transition-fast);
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  &:hover { text-decoration: underline; }
`;

/* ─── Footer strip ────────────────────────────────────────────────────────── */

const FooterStrip = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-6);
  padding-top: var(--spacing-10);
  margin-top: var(--spacing-4);
`;

const FooterStripLink = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: 40px;
  padding: var(--spacing-1) var(--spacing-2);
  gap: var(--spacing-2);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  letter-spacing: var(--tracking-wider);
  text-transform: uppercase;
  color: var(--text-secondary);
  text-decoration: none;
  transition: color var(--transition-fast);

  svg { width: 13px; height: 13px; }
  &:hover { color: var(--accent-text); }
`;

/* ─── Constants ───────────────────────────────────────────────────────────── */

const INITIAL_ARCHIVE_COUNT = 11;
const SKELETON_COUNT = 6;

function collectTags(posts: BlogPost[]): string[] {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.tags ?? []) {
      counts.set(tag.name, (counts.get(tag.name) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name]) => name);
}

/* ─── Component ───────────────────────────────────────────────────────────── */

const Blog: React.FC = () => {
  const { posts, loading, error } = useDevtoPosts();
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    if (activeTag && !posts.some(p => p.tags?.some(t => t.name === activeTag))) {
      setActiveTag(null);
    }
  }, [posts, activeTag]);

  const tags = useMemo(() => collectTags(posts), [posts]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const isFiltered = activeTag !== null || normalizedQuery.length > 0;

  const visiblePosts = useMemo(() => {
    return posts.filter(post => {
      if (activeTag && !post.tags?.some(t => t.name === activeTag)) return false;
      if (!normalizedQuery) return true;
      return (
        post.title.toLowerCase().includes(normalizedQuery) ||
        post.brief.toLowerCase().includes(normalizedQuery) ||
        (post.tags ?? []).some(t => t.name.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [posts, activeTag, normalizedQuery]);

  const featuredPost = !isFiltered && visiblePosts.length > 0 ? visiblePosts[0] : null;
  const archivePosts = featuredPost ? visiblePosts.slice(1) : visiblePosts;
  const hasMoreArchive = !isFiltered && archivePosts.length > INITIAL_ARCHIVE_COUNT;
  const displayedArchivePosts =
    hasMoreArchive && !showAll ? archivePosts.slice(0, INITIAL_ARCHIVE_COUNT) : archivePosts;

  return (
    <>
      <SEO
        title="Technical Writing on Security, Rust & AI — Rolan Lobo"
        description="30+ technical articles by Rolan Lobo covering cryptography, LSB steganography, polyglot files, Rust & Tauri engineering, Python concurrency, and React."
        keywords="Rolan Lobo blog, Dev.to articles, Rust, Tauri, Python, AES-256, steganography, polyglot files, security engineering, React"
        url={`${SITE_URL}${ROUTES.BLOG}`}
        type="website"
      />

      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Technical Writing on Security, Rust & AI — Rolan Lobo',
            description:
              'Technical articles by Rolan Lobo published on Dev.to covering cryptography, steganography, Rust, Tauri, Python, and web engineering.',
            url: `${SITE_URL}${ROUTES.BLOG}`,
            inLanguage: 'en-US',
            author: { '@id': `${SITE_URL}/#person` },
            ...(posts.length > 0
              ? {
                  mainEntity: {
                    '@type': 'ItemList',
                    numberOfItems: posts.length,
                    itemListElement: posts.map((post, index) => ({
                      '@type': 'ListItem',
                      position: index + 1,
                      name: post.title,
                      url: post.url,
                    })),
                  },
                }
              : {}),
          })}
        </script>
      </Helmet>

      <PageWrapper data-blog-state={loading ? 'loading' : error ? 'error' : 'ready'}>
        <Container>

          <RegisterRow
            $compact
            $compactMobile
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <span>04 / WRITING</span>
            <span>ENGINEERING DISPATCHES</span>
            <span>DEV.TO SYNDICATION</span>
          </RegisterRow>

          <HeroRow>
            <HeroLeft
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42 }}
            >
              <PageLabel>Writing // Dev.to</PageLabel>
              <PageTitle>Technical Writing</PageTitle>
              <PageSubtitle>
                {BLOG_INTRO}
              </PageSubtitle>
            </HeroLeft>

            <HeroRight
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.42, delay: 0.14 }}
            >
              <DevToLink
                as="a"
                $variant="secondary"
                $size="md"
                href="https://dev.to/rolan_r_n_r"
                target="_blank"
                rel="noopener noreferrer"
              >
                Read on Dev.to <ExternalSVG />
              </DevToLink>
            </HeroRight>
          </HeroRow>

          {!loading && !error && posts.length > 0 && (
            <FilterRow
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.18 }}
            >
              <FilterControls>
                {tags.length > 0 && (
                  <FilterBar role="group" aria-label="Filter by topic">
                    <FilterTab
                      type="button"
                      $active={activeTag === null}
                      onClick={() => setActiveTag(null)}
                      aria-pressed={activeTag === null}
                    >
                      All
                    </FilterTab>
                    {tags.map(tag => (
                      <FilterTab
                        type="button"
                        key={tag}
                        $active={activeTag === tag}
                        onClick={() => setActiveTag(activeTag === tag ? null : tag)}
                        aria-pressed={activeTag === tag}
                      >
                        #{tag}
                      </FilterTab>
                    ))}
                  </FilterBar>
                )}
                <SearchInput
                  id="blog-search"
                  name="search"
                  type="search"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search articles…"
                  aria-label="Search technical writing"
                  autoCorrect="off"
                  autoCapitalize="none"
                  spellCheck={false}
                />
              </FilterControls>
              <PostCount>
                {visiblePosts.length} article{visiblePosts.length !== 1 ? 's' : ''}
              </PostCount>
            </FilterRow>
          )}

          {loading && (
            <div>
              {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
                <SkeletonRowBlock key={i} />
              ))}
            </div>
          )}

          {!loading && error && (
            <StateBox
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35 }}
            >
              <StateTitle>Couldn't load articles</StateTitle>
              <StateBody>The Dev.to API may be temporarily unavailable.</StateBody>
              <StateLink
                href="https://dev.to/rolan_r_n_r"
                target="_blank"
                rel="noopener noreferrer"
              >
                Read directly on Dev.to →
              </StateLink>
            </StateBox>
          )}

          {!loading && !error && posts.length === 0 && (
            <StateBox
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35 }}
            >
              <StateTitle>No articles yet</StateTitle>
              <StateBody>Check back soon — I publish regularly on Dev.to.</StateBody>
              <StateLink
                href="https://dev.to/rolan_r_n_r"
                target="_blank"
                rel="noopener noreferrer"
              >
                Follow on Dev.to →
              </StateLink>
            </StateBox>
          )}

          {!loading && !error && posts.length > 0 && visiblePosts.length === 0 && (
            <StateBox
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35 }}
            >
              <StateTitle>No matching articles</StateTitle>
              <StateBody>Try clearing the topic filter or search query.</StateBody>
              <StateLink
                as="button"
                type="button"
                onClick={() => { setActiveTag(null); setSearchQuery(''); }}
              >
                Show all articles →
              </StateLink>
            </StateBox>
          )}

          {!loading && !error && featuredPost && (
            <FeaturedSection aria-label="Featured article">
              <SectionLabelHeading>SPEC // Latest Dispatch</SectionLabelHeading>
              <FeaturedArticleCard
                href={featuredPost.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FeaturedArticleBody>
                  <FeaturedMeta>
                    <time dateTime={featuredPost.publishedAt}>
                      {formatPostDate(featuredPost.publishedAt)}
                    </time>
                    {featuredPost.tags?.slice(0, 3).map(tag => (
                      <FeaturedTag key={tag.name}>#{tag.name}</FeaturedTag>
                    ))}
                  </FeaturedMeta>
                  <FeaturedArticleTitle as="h3" className="featured-title">
                    {featuredPost.title}
                  </FeaturedArticleTitle>
                  {featuredPost.brief && (
                    <FeaturedArticleExcerpt>{featuredPost.brief}</FeaturedArticleExcerpt>
                  )}
                  <FeaturedReadMore>
                    Read on Dev.to{' '}
                    <span className="featured-arrow" aria-hidden="true" style={{ display: 'inline-flex' }}>
                      <ArrowUpRightSVG size={15} />
                    </span>
                  </FeaturedReadMore>
                </FeaturedArticleBody>

                {featuredPost.coverImage?.url && (
                  <FeaturedCover>
                    <img
                      src={featuredPost.coverImage.url}
                      alt=""
                      width={1000}
                      height={420}
                      loading="eager"
                      decoding="sync"
                      crossOrigin="anonymous"
                      referrerPolicy="no-referrer"
                    />
                  </FeaturedCover>
                )}
              </FeaturedArticleCard>
            </FeaturedSection>
          )}

          {!loading && !error && archivePosts.length > 0 && (
            <section>
              <SectionLabelHeading>
                {featuredPost ? 'Index // Archive' : activeTag ? `#${activeTag}` : 'Matching Articles'}
              </SectionLabelHeading>
              <PostList key={`${activeTag ?? 'all'}-${normalizedQuery}`}>
                {displayedArchivePosts.map((post) => (
                  <BlogCard key={post.id} post={post} headingAs="h3" activeTag={activeTag} />
                ))}
              </PostList>
              {hasMoreArchive && (
                <div style={{ display: 'flex', justifyContent: 'center', marginTop: 'var(--spacing-8)' }}>
                  <Button
                    type="button"
                    $variant="outline"
                    $size="md"
                    aria-expanded={showAll}
                    onClick={() => setShowAll(prev => !prev)}
                  >
                    {showAll
                      ? 'Show fewer articles'
                      : `Show all ${archivePosts.length} archived articles`}
                  </Button>
                </div>
              )}
            </section>
          )}

          {!loading && !error && posts.length > 0 && (
            <FooterStrip>
              <FooterStripLink
                href="https://dev.to/rolan_r_n_r"
                target="_blank"
                rel="noopener noreferrer"
              >
                All articles on Dev.to <ExternalSVG />
              </FooterStripLink>
            </FooterStrip>
          )}

          <noscript>
            <p style={{ color: 'var(--text-secondary)', marginTop: '2rem', fontSize: '0.875rem' }}>
              Articles are loaded from Dev.to.{' '}
              <a href="https://dev.to/rolan_r_n_r" rel="noopener noreferrer">
                Read all articles by Rolan Lobo on Dev.to →
              </a>
            </p>
          </noscript>

        </Container>
      </PageWrapper>
    </>
  );
};

export default Blog;
