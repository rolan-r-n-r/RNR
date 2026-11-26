import React, { useState, useEffect, useMemo } from 'react';
import styled, { keyframes } from 'styled-components';
import { m } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Container, Button } from '../components/layout/primitives';
import { glassSurface, glassSurfaceHover, glassControl, chipSurface } from '../styles/surfaces';
import SEO from '../components/SEO';
import { formatPostDate, type BlogPost } from '../utils/devto';
import { useDevtoPosts } from '../hooks/useDevtoPosts';
import { ExternalSVG, ArrowUpRightSVG } from '../components/icons';
import { BLOG_INTRO, SITE_URL } from '../utils/site';
import BlogCard from '../components/BlogCard';

/* ─── Layout ──────────────────────────────────────────────────────────────── */

const PageWrapper = styled.div`
  padding-top: 100px;
  padding-bottom: var(--spacing-20);
  min-height: 100vh;

  @media (max-width: 768px) {
    padding-top: 90px;
    padding-bottom: var(--spacing-16);
  }
`;

const HeroRow = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--spacing-8);
  padding: var(--spacing-12) 0 var(--spacing-10);
  border-bottom: 1px solid var(--hairline);
  margin-bottom: var(--spacing-10);

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-4);
    padding: var(--spacing-8) 0 var(--spacing-8);
    margin-bottom: var(--spacing-8);
  }
`;

const HeroLeft = styled(m.div)``;

const PageLabel = styled.p`
  font-size: var(--text-2xs);
  font-weight: var(--font-bold);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--dark-600);
  margin-bottom: var(--spacing-3);
`;

const PageTitle = styled(m.h1)`
  font-size: clamp(2.2rem, 5vw, 3.5rem);
  font-weight: var(--font-extrabold);
  color: var(--dark-50);
  letter-spacing: var(--tracking-tighter);
  line-height: 1.05;
  margin-bottom: var(--spacing-4);
`;

const PageSubtitle = styled(m.p)`
  font-size: var(--text-base);
  color: var(--dark-500);
  max-width: 480px;
  line-height: 1.65;
`;

const HeroRight = styled(m.div)`
  flex-shrink: 0;
`;

const DevToLink = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  padding: var(--spacing-1) 0;
  gap: var(--spacing-2);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--dark-400);
  text-decoration: none;
  transition: color 0.18s ease;

  svg { width: 14px; height: 14px; opacity: 0.7; transition: opacity 0.18s ease; }

  &:hover {
    color: var(--accent-text);
    svg { opacity: 1; }
  }
`;

/* ─── Filter & search bar ─────────────────────────────────────────────────── */

const FilterRow = styled(m.div)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--spacing-3);
  margin-bottom: var(--spacing-8);
  max-width: 100%;
`;

const FilterControls = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  flex-wrap: wrap;
  flex: 1 1 auto;
  min-width: 0;

  @media (max-width: 768px) {
    flex: 1 1 100%;
    width: 100%;
    flex-direction: column;
    align-items: stretch;
  }
`;

const FilterBar = styled.div`
  ${glassSurface}
  display: flex;
  align-items: center;
  gap: 2px;
  border-radius: var(--radius-lg);
  padding: 4px;
  max-width: 100%;
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar { display: none; }

  @media (max-width: 640px) {
    width: 100%;
  }
`;

const FilterTab = styled.button<{ $active: boolean }>`
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  min-height: 36px;
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.18s ease, color 0.18s ease;
  border: none;
  font-family: inherit;

  @media (max-width: 640px) {
    min-height: 44px;
  }

  ${props => props.$active ? `
    background: var(--hairline-strong);
    color: var(--dark-100);
  ` : `
    background: transparent;
    color: var(--dark-400);
    &:hover { background: var(--hairline-faint); color: var(--dark-200); }
  `}
`;

const SearchInput = styled.input`
  ${glassControl}
  height: 44px;
  min-width: 220px;
  flex: 1 1 220px;
  max-width: 300px;
  padding: 0 var(--spacing-4);
  border-radius: var(--radius-lg);
  font-size: var(--text-sm);
  color: var(--dark-100);

  &::placeholder { color: var(--dark-500); }

  &:focus {
    outline: none;
    border-color: var(--accent-primary);
    box-shadow: 0 0 0 2px var(--accent-subtle);
  }

  @media (max-width: 768px) {
    flex: none;
    width: 100%;
    max-width: none;
  }
`;

const PostCount = styled.p`
  font-size: var(--text-sm);
  color: var(--dark-500);
  font-family: var(--font-mono);
  flex-shrink: 0;
`;

/* ─── Featured editorial article ──────────────────────────────────────────── */

const SectionLabelHeading = styled.h2`
  font-size: var(--text-xs);
  font-weight: var(--font-bold);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--dark-400);
  margin-bottom: var(--spacing-4);
`;

const FeaturedSection = styled.section`
  margin-bottom: var(--spacing-10);
`;

const FeaturedArticleCard = styled.a`
  ${glassSurface}
  ${glassSurfaceHover}
  display: grid;
  grid-template-columns: 1.25fr 1fr;
  gap: var(--spacing-8);
  padding: var(--spacing-8);
  text-decoration: none;
  align-items: center;

  &:hover .featured-title { color: var(--dark-50); }
  &:hover .featured-arrow { color: var(--accent-text); transform: translate(2px, -2px); }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: var(--spacing-5);
    padding: var(--spacing-6);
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
  gap: var(--spacing-2);
  font-size: var(--text-xs);
  font-family: var(--font-mono);
  color: var(--dark-400);
`;

const FeaturedTag = styled.span`
  ${chipSurface}
  padding: 2px 8px;
  border-radius: var(--radius-sm);
  font-size: var(--text-2xs);
  color: var(--dark-400);
`;

const FeaturedArticleTitle = styled.h2`
  font-size: clamp(1.35rem, 2.5vw, 1.75rem);
  font-weight: var(--font-bold);
  color: var(--dark-100);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-tight);
  transition: color var(--transition-fast);
`;

const FeaturedArticleExcerpt = styled.p`
  font-size: var(--text-sm);
  color: var(--dark-300);
  line-height: var(--leading-relaxed);
  max-width: 65ch;
`;

const FeaturedReadMore = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: var(--accent-text);
  margin-top: var(--spacing-2);

  .featured-arrow {
    transition: transform var(--transition-fast), color var(--transition-fast);
  }
`;

const FeaturedCover = styled.div`
  width: 100%;
  aspect-ratio: 16 / 9;
  border-radius: var(--radius-lg);
  overflow: hidden;
  background: var(--dark-900);
  border: 1px solid var(--hairline);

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

const ShowMoreWrap = styled.div`
  display: flex;
  justify-content: center;
  margin-top: var(--spacing-8);
`;

/* ─── Post list ───────────────────────────────────────────────────────────── */

const postListFadeIn = keyframes`
  from { opacity: 0.7; transform: translateY(3px); }
  to   { opacity: 1; transform: translateY(0); }
`;

const PostList = styled.div`
  min-height: 240px;
  animation: ${postListFadeIn} 0.15s cubic-bezier(0.16, 1, 0.3, 1);
  /* BlogCard rows handle their own borders — no wrapper border needed */
`;

/* One shimmer keyframe, shared by every skeleton element. */
const shimmer = keyframes`
  0%   { opacity: 0.4; }
  50%  { opacity: 0.7; }
  100% { opacity: 0.4; }
`;

const SkeletonRow = styled.div`
  display: grid;
  grid-template-columns: 1fr var(--blog-thumb-w);
  gap: var(--spacing-6);
  padding: var(--spacing-6) 0;
  border-bottom: 1px solid var(--divider);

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
  background: var(--hairline-faint);
  border-radius: var(--radius-sm);
  animation: ${shimmer} 1.6s ease-in-out infinite;
`;

const SkeletonThumb = styled.div`
  width: var(--blog-thumb-w);
  height: var(--blog-thumb-h);
  border-radius: var(--radius-md);
  background: var(--hairline-faint);
  animation: ${shimmer} 1.6s ease-in-out infinite;

  @media (max-width: 640px) { display: none; }
`;

/* Single skeleton row — reused by the loading list and each card's Suspense
   fallback so the two can never drift out of sync. */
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
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  color: var(--dark-300);
  margin-bottom: var(--spacing-3);
`;

const StateBody = styled.p`
  font-size: var(--text-sm);
  color: var(--dark-600);
  margin-bottom: var(--spacing-6);
`;

const StateLink = styled.a`
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--accent-primary);
  text-decoration: none;
  transition: opacity 0.18s ease;
  /* Reset so the same component renders cleanly as <button> (filter reset). */
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  font-family: inherit;
  &:hover { opacity: 0.75; }
`;

/* ─── Footer strip ────────────────────────────────────────────────────────── */

const FooterStrip = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding-top: var(--spacing-12);
  border-top: 1px solid var(--divider);
  margin-top: var(--spacing-4);
`;

const FooterStripLink = styled.a`
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  padding: var(--spacing-1) 0;
  gap: var(--spacing-2);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--dark-400);
  text-decoration: none;
  transition: color 0.18s ease;

  svg { width: 13px; height: 13px; }
  &:hover { color: var(--accent-text); }
`;

/* ─── Constants ───────────────────────────────────────────────────────────── */

const SKELETON_COUNT = 6;
const INITIAL_ARCHIVE_COUNT = 12;

// Most frequently used tags across all posts (used for topic filtering)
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
  const [showAllPosts, setShowAllPosts] = useState(false);

  // If a re-fetch drops the tag the user had selected, clear the filter so the
  // list falls back to all posts instead of silently emptying.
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
  const displayedArchive = !isFiltered && !showAllPosts
    ? archivePosts.slice(0, INITIAL_ARCHIVE_COUNT)
    : archivePosts;
  const hasMoreArchive = !isFiltered && !showAllPosts && archivePosts.length > INITIAL_ARCHIVE_COUNT;

  return (
    <>
      <SEO
        title="Technical Writing — Rolan Lobo"
        description="Technical articles on encryption, React, Python, security engineering, and privacy-first software. Published on Dev.to."
        keywords="Rolan Lobo blog, Dev.to articles, web development, React, Python, AES-256, security tools, steganography, software engineering"
        url={`${SITE_URL}/blog`}
        type="website"
      />

      {/* JSON-LD — CollectionPage for Google */}
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'CollectionPage',
            name: 'Technical Writing — Rolan Lobo',
            description:
              'Technical articles by Rolan Lobo published on Dev.to. Topics include encryption, React, Python, TypeScript, security tools, and software engineering.',
            url: `${SITE_URL}/blog`,
            inLanguage: 'en-US',
            author: {
              '@type': 'Person',
              name: 'Rolan Lobo',
              alternateName: 'Rolan RNR',
              url: `${SITE_URL}/`,
              sameAs: [
                'https://dev.to/rolan_r_n_r',
                'https://github.com/rolan-r-n-r',
                'https://www.linkedin.com/in/rolan-lobo/',
              ],
            },
          })}
        </script>
      </Helmet>

      <PageWrapper data-blog-state={loading ? 'loading' : error ? 'error' : 'ready'}>
        <Container>

          {/* ── Hero ── */}
          <HeroRow>
            <HeroLeft
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <PageLabel>Writing</PageLabel>
              <PageTitle>Technical Writing</PageTitle>
              <PageSubtitle>
                {BLOG_INTRO}
              </PageSubtitle>
            </HeroLeft>

            <HeroRight
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <DevToLink
                href="https://dev.to/rolan_r_n_r"
                target="_blank"
                rel="noopener noreferrer"
              >
                Read on Dev.to <ExternalSVG />
              </DevToLink>
            </HeroRight>
          </HeroRow>

          {/* ── Filters + search + count ── */}
          {!loading && !error && posts.length > 0 && (
            <FilterRow
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.3 }}
            >
              <FilterControls>
                {tags.length > 0 && (
                  <FilterBar role="group" aria-label="Filter by topic">
                    <FilterTab
                      $active={activeTag === null}
                      onClick={() => setActiveTag(null)}
                      aria-pressed={activeTag === null}
                    >
                      All
                    </FilterTab>
                    {tags.map(tag => (
                      <FilterTab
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
                  type="search"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search articles…"
                  aria-label="Search technical writing"
                />
              </FilterControls>
              <PostCount>
                {visiblePosts.length} article{visiblePosts.length !== 1 ? 's' : ''}
              </PostCount>
            </FilterRow>
          )}

          {/* ── Loading skeletons ── */}
          {loading && (
            <div>
              {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
                <SkeletonRowBlock key={i} />
              ))}
            </div>
          )}

          {/* ── Error ── */}
          {!loading && error && (
            <StateBox
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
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

          {/* ── Empty ── */}
          {!loading && !error && posts.length === 0 && (
            <StateBox
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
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

          {/* ── Filtered to nothing ── */}
          {!loading && !error && posts.length > 0 && visiblePosts.length === 0 && (
            <StateBox
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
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

          {/* ── Featured lead article (unfiltered) ── */}
          {!loading && !error && featuredPost && (
            <FeaturedSection aria-label="Featured article">
              <SectionLabelHeading as="p">Latest Article</SectionLabelHeading>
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
                  <FeaturedArticleTitle className="featured-title">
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
                      loading="eager"
                      decoding="async"
                      crossOrigin="anonymous"
                      referrerPolicy="no-referrer"
                    />
                  </FeaturedCover>
                )}
              </FeaturedArticleCard>
            </FeaturedSection>
          )}

          {/* ── Post list ── */}
          {!loading && !error && displayedArchive.length > 0 && (
            <section>
              <SectionLabelHeading>
                {featuredPost ? 'More Articles' : activeTag ? `#${activeTag}` : 'Matching Articles'}
              </SectionLabelHeading>
              <PostList key={`${activeTag ?? 'all'}-${normalizedQuery}`}>
                {displayedArchive.map((post) => (
                  <BlogCard key={post.id} post={post} headingAs="h3" />
                ))}
              </PostList>

              {hasMoreArchive && (
                <ShowMoreWrap>
                  <Button
                    type="button"
                    $variant="outline"
                    $size="md"
                    onClick={() => setShowAllPosts(true)}
                  >
                    Show all {archivePosts.length} articles
                  </Button>
                </ShowMoreWrap>
              )}
            </section>
          )}

          {/* ── Footer strip ── */}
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

          {/* Static fallback for crawlers */}
          <noscript>
            <p style={{ color: 'var(--dark-400)', marginTop: '2rem', fontSize: '0.875rem' }}>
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
