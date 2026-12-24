import React, { useState } from 'react';
import styled from 'styled-components';
import { m, Variants } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Container, Button, SectionHeading, RegisterRow } from '../components/layout/primitives';
import SEO from '../components/SEO';
import { projectsData, PROJECT_CATEGORIES, projectPath } from '../data/projects';
import type { Project } from '../data/projects';
import { ArrowRightSVG, DownloadSVG, ExternalSVG, GitHubSVG } from '../components/icons';
import { InlineLink } from './projects/styled';
import { useDevtoPosts } from '../hooks/useDevtoPosts';
import { BLOG_INTRO, OG_IMAGE, SITE_URL } from '../utils/site';
import { ROUTES } from '../utils/routes';
import BlogCard from '../components/BlogCard';
import ResumeDownload from '../components/ResumeDownload';

const profileImage    = '/images/Home_dp.avif';
const profileImage900 = '/images/Home_dp_900.avif';
const profileImage600 = '/images/Home_dp_600.avif';
const profileImage450 = '/images/Home_dp_450.avif';
const profileImage300 = '/images/Home_dp_300.avif';
const profileImage150 = '/images/Home_dp_150.avif';

/* ─── Hero: Swiss Architectural Grid ──────────────────────────────────────── */

const HeroSection = styled.section`
  padding-top: calc(var(--nav-height) + var(--spacing-8));
  padding-bottom: var(--spacing-14);

  @media (max-width: 768px) {
    padding-top: calc(var(--nav-height) + var(--spacing-6));
    padding-bottom: var(--spacing-10);
  }
`;

const StatementBlock = styled(m.div)`
  padding-bottom: var(--spacing-8);

  @media (max-width: 768px) {
    padding-bottom: var(--spacing-6);
  }
`;

const Headline = styled.h1`
  font-family: var(--font-display);
  font-size: clamp(2.35rem, 1.25rem + 4vw, 5.15rem);
  font-weight: var(--font-semibold);
  font-stretch: 105%;
  line-height: 0.98;
  letter-spacing: var(--tracking-tighter);
  color: var(--text-primary);

  span {
    display: block;
    margin-top: var(--spacing-2);
    font-size: 0.72em;
    font-weight: var(--font-medium);
    font-stretch: 94%;
    color: var(--text-muted);
    letter-spacing: -0.02em;
    line-height: 1.08;
  }
`;

/* Lower asymmetric 3-part hero matrix: Brief + Portrait Plate + Spec Ledger */
const HeroMatrix = styled(m.div)`
  display: grid;
  grid-template-columns: minmax(0, 1.48fr) minmax(240px, 0.82fr) minmax(210px, 0.72fr);
  border-top: 1px solid var(--border-default);
  border-bottom: 1px solid var(--border-default);

  @media (max-width: 1024px) {
    grid-template-columns: minmax(0, 1fr) minmax(240px, 0.9fr);
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const BriefCell = styled.div`
  padding: var(--spacing-8) var(--spacing-8) var(--spacing-8) 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--spacing-6);
  min-width: 0;

  @media (max-width: 1024px) {
    grid-column: 1 / -1;
    padding: var(--spacing-6) 0;
    border-bottom: 1px solid var(--border-default);
  }
`;

const Subheadline = styled.p`
  font-family: var(--font-body);
  font-size: var(--text-base);
  color: var(--text-secondary);
  line-height: var(--leading-relaxed);
  max-width: 48ch;
`;

const ActionsGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-5);
`;

const CTAContainer = styled.div`
  display: flex;
  gap: var(--spacing-2);
  align-items: center;
  flex-wrap: wrap;

  @media (min-width: 1025px) and (max-width: 1480px) {
    > a, > div > a {
      padding-left: var(--spacing-4);
      padding-right: var(--spacing-4);
    }
  }

  @media (max-width: 640px) {
    width: 100%;
    gap: var(--spacing-3);

    > a, > button, > div {
      flex: 1 1 auto;
      justify-content: center;
      text-align: center;
    }
  }
`;

const AvailabilityLine = styled.div`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--text-muted);
`;

const StatusSquare = styled.span`
  width: 6px;
  height: 6px;
  background: var(--accent-primary);
  flex-shrink: 0;
`;

/* Integrated Portrait Plate */
const PortraitCell = styled.figure`
  margin: 0;
  padding: var(--spacing-6);
  border-left: 1px solid var(--border-default);
  border-right: 1px solid var(--border-default);
  background: var(--bg-raised);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--spacing-3);

  @media (max-width: 1024px) {
    border-left: none;
    padding: var(--spacing-6) var(--spacing-6) var(--spacing-6) 0;
    background: transparent;
  }

  @media (max-width: 640px) {
    border-right: none;
    border-bottom: 1px solid var(--border-default);
    padding: var(--spacing-5) 0;
  }
`;

const PortraitViewport = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background: var(--bg-secondary);
  border: 1px solid var(--border-default);

  @media (max-width: 640px) {
    max-width: 240px;
  }
`;

const ProfileLayer = styled.div<{ $visible: boolean }>`
  position: absolute;
  inset: 0;
  opacity: ${props => (props.$visible ? 1 : 0)};
  pointer-events: ${props => (props.$visible ? 'auto' : 'none')};
  transition: opacity var(--transition-fast);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
    transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
  }

  &:hover img {
    transform: scale(1.025);
  }
`;

const ResumePreviewLayer = styled.div<{ $visible: boolean }>`
  position: absolute;
  inset: 0;
  opacity: ${props => (props.$visible ? 1 : 0)};
  pointer-events: ${props => (props.$visible ? 'auto' : 'none')};
  transition: opacity var(--transition-fast);
  background: var(--bg-raised);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-4);

  img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
    border: 1px solid var(--border-default);
  }
`;

const PortraitCaption = styled.figcaption`
  display: flex;
  justify-content: space-between;
  gap: var(--spacing-3);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  letter-spacing: var(--tracking-wider);
  text-transform: uppercase;
  color: var(--text-muted);

  span:first-child { color: var(--text-primary); }
`;

/* Vertical Specification Ledger (Statistics) */
const LedgerCell = styled.div`
  display: flex;
  flex-direction: column;

  @media (max-width: 1024px) {
    padding-left: var(--spacing-6);
  }

  @media (max-width: 640px) {
    padding-left: 0;
    border-bottom: 1px solid var(--border-default);
  }
`;

const LedgerRow = styled.div`
  flex: 1;
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--spacing-4);
  padding: var(--spacing-5) 0 var(--spacing-5) var(--spacing-6);

  & + & {
    border-top: 1px solid var(--border-default);
  }

  @media (max-width: 1024px) {
    padding: var(--spacing-5) 0;
  }
`;

const StatValue = styled.span`
  font-family: var(--font-display);
  font-variant-numeric: tabular-nums;
  font-size: var(--text-3xl);
  font-weight: var(--font-semibold);
  color: var(--text-primary);
  line-height: 1;
  letter-spacing: var(--tracking-tight);

  em {
    font-style: normal;
    color: var(--accent-primary);
  }
`;

const StatLabel = styled.span`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: var(--tracking-wider);
  text-align: right;
`;

/* ─── Selected Work: Variable 3-Tier Modular Grid ─────────────────────────── */

const FeaturedSection = styled.section`
  padding: var(--section-y) 0;

  @media (max-width: 768px) { padding: var(--section-y-sm) 0; }
`;

const SectionLink = styled(Link)`
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  color: var(--text-primary);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  transition: color var(--transition-fast);

  &:hover { color: var(--accent-text); }
`;

/* Tier 1: Flagship Project with Pale Blue Blueprint Spec Column */
const FlagshipCard = styled.article`
  position: relative;
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr) 360px;
  background: var(--bg-raised);
  border: 1px solid var(--border-default);
  margin-bottom: var(--spacing-8);
  transition: border-color var(--transition-fast);

  &:hover {
    border-color: var(--text-primary);
  }

  &:hover .flagship-title { color: var(--accent-text); }
  &:hover .card-arrow { transform: translateX(3px); color: var(--accent-primary); }
  &:hover .product-mark img,
  &:focus-within .product-mark img {
    transform: scale(1.02);
  }

  @media (max-width: 1024px) {
    grid-template-columns: minmax(0, 1fr) 300px;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    margin-bottom: var(--spacing-6);
  }
`;

const FlagshipSpecPane = styled.div`
  background: var(--bg-blueprint);
  border-right: 1px solid var(--border-default);
  padding: var(--spacing-6);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--spacing-4);

  @media (max-width: 1024px) {
    grid-column: 1 / -1;
    border-right: none;
    border-bottom: 1px solid var(--border-default);
    flex-direction: row;
    align-items: center;
    padding: var(--spacing-4) var(--spacing-6);
  }

  @media (max-width: 640px) {
    padding: var(--spacing-4) var(--spacing-5);
  }
`;

const FlagshipIndex = styled.span`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--accent-text);
`;

const FlagshipCategory = styled.span`
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  letter-spacing: var(--tracking-wider);
  text-transform: uppercase;
  color: var(--text-secondary);
`;

const FlagshipBody = styled.div`
  padding: var(--spacing-8);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--spacing-4);
  min-width: 0;

  @media (max-width: 640px) {
    padding: var(--spacing-5);
  }
`;

const FlagshipTitle = styled.h3`
  font-family: var(--font-display);
  font-size: var(--text-3xl);
  font-weight: var(--font-semibold);
  color: var(--text-primary);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-tight);
  transition: color var(--transition-fast);
`;

const FlagshipDesc = styled.p`
  font-size: var(--text-sm);
  color: var(--text-secondary);
  line-height: var(--leading-relaxed);
  max-width: 52ch;
`;

const CardTitleLink = styled(Link)`
  color: inherit;
  text-decoration: none;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
  }

  &:focus-visible {
    outline-offset: 4px;
  }
`;

const CardFooter = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
  margin-top: auto;
`;

const CardLinksRow = styled.div`
  position: relative;
  z-index: 1;
  pointer-events: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-4);
  flex-wrap: wrap;
  padding-top: var(--spacing-3);
  border-top: 1px solid var(--hairline);
`;

const ExternalActions = styled.div`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-4);
  flex-wrap: wrap;

  a {
    pointer-events: auto;
  }
`;

const TechLine = styled.span`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--text-muted);
`;

const ActionCue = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--accent-text);

  .card-arrow {
    display: inline-flex;
    transition: transform var(--transition-fast), color var(--transition-fast);
  }
`;

const FlagshipVisual = styled.div`
  border-left: 1px solid var(--border-default);
  background: var(--bg-secondary);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-width: 0;

  @media (max-width: 768px) {
    border-left: none;
    border-top: 1px solid var(--border-default);
  }
`;

const FlagshipBrandBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-3) var(--spacing-5);
  background: var(--media-plate-bg);
  border-bottom: 1px solid var(--border-default);
  isolation: isolate;

  img {
    height: 76px;
    width: auto;
    max-width: 100%;
    object-fit: contain;
    mix-blend-mode: multiply;
    filter: contrast(1.05);
    transition: transform var(--transition-normal);
  }
`;

const FlagshipOutcomesGrid = styled.div`
  flex: 1;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
`;

const FlagshipOutcomeCell = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: var(--spacing-1);
  padding: var(--spacing-4) var(--spacing-5);

  &:nth-child(even) {
    border-left: 1px solid var(--border-default);
  }

  &:nth-child(n + 3) {
    border-top: 1px solid var(--border-default);
  }
`;

const OutcomeValue = styled.span`
  font-family: var(--font-display);
  font-variant-numeric: tabular-nums;
  font-size: var(--text-xl);
  font-weight: var(--font-semibold);
  color: var(--text-primary);
  line-height: 1.1;
  letter-spacing: var(--tracking-tight);
`;

const OutcomeLabel = styled.span`
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: var(--tracking-wider);
  line-height: 1.35;
`;

const TitleRow = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  min-width: 0;
`;

const ProductMark = styled.div<{ $bg: string; $fit: 'cover' | 'contain'; $pad?: boolean }>`
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--border-default);
  border-radius: var(--radius-xs);
  background: ${props => props.$bg};
  padding: ${props => (props.$pad ? '3px' : '0')};
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: ${props => props.$fit};
    filter: grayscale(1);
    opacity: 0.78;
    transition: filter var(--transition-normal), opacity var(--transition-normal);
  }
`;

/* Tier 2: Paired 2-Column Projects */
const PairGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  border-top: 1px solid var(--border-default);
  border-bottom: 1px solid var(--border-default);

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const PairItem = styled.article`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
  padding: var(--spacing-8) var(--spacing-8) var(--spacing-8) 0;
  transition: background var(--transition-fast);

  & + & {
    border-left: 1px solid var(--border-default);
    padding: var(--spacing-8) 0 var(--spacing-8) var(--spacing-8);
  }

  &:hover .pair-title { color: var(--accent-text); }
  &:hover .card-arrow { color: var(--accent-primary); transform: translateX(3px); }
  &:hover .product-mark img,
  &:focus-within .product-mark img {
    filter: grayscale(0);
    opacity: 1;
  }

  @media (max-width: 768px) {
    padding: var(--spacing-6) 0;

    & + & {
      border-left: none;
      border-top: 1px solid var(--border-default);
      padding: var(--spacing-6) 0;
    }
  }
`;

const PairHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-3);
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  letter-spacing: var(--tracking-wider);
  text-transform: uppercase;
  color: var(--text-muted);

  span:first-child { color: var(--accent-text); }
`;

const PairTitle = styled.h3`
  font-family: var(--font-display);
  font-size: var(--text-2xl);
  font-weight: var(--font-semibold);
  color: var(--text-primary);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-tight);
  transition: color var(--transition-fast);
`;

const PairDesc = styled.p`
  font-size: var(--text-sm);
  color: var(--text-secondary);
  line-height: var(--leading-relaxed);
  max-width: 52ch;
`;

/* Tier 3: Three-Column Typographic Specification Strip */
const TrioGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-bottom: 1px solid var(--border-default);

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
  }
`;

const TrioItem = styled.article`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
  padding: var(--spacing-7) var(--spacing-6) var(--spacing-7) 0;

  & + & {
    border-left: 1px solid var(--border-default);
    padding: var(--spacing-7) var(--spacing-6);
  }

  &:last-child {
    padding-right: 0;
  }

  &:hover .trio-title { color: var(--accent-text); }
  &:hover .card-arrow { color: var(--accent-primary); transform: translateX(3px); }
  &:hover .product-mark img,
  &:focus-within .product-mark img {
    filter: grayscale(0);
    opacity: 1;
  }

  @media (max-width: 900px) {
    padding: var(--spacing-6) 0;

    & + & {
      border-left: none;
      border-top: 1px solid var(--border-default);
      padding: var(--spacing-6) 0;
    }
  }
`;

const TrioTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  letter-spacing: var(--tracking-wider);
  text-transform: uppercase;
  color: var(--text-muted);

  span:first-child { color: var(--accent-text); }
`;

const TrioTitle = styled.h3`
  font-family: var(--font-display);
  font-size: var(--text-xl);
  font-weight: var(--font-semibold);
  color: var(--text-primary);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-tight);
  transition: color var(--transition-fast);
`;

const TrioDesc = styled.p`
  font-size: var(--text-sm);
  color: var(--text-secondary);
  line-height: var(--leading-relaxed);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
`;

/* ─── Technical Writing Band (Recessed Architectural Stone) ────────────────── */

const BlogSection = styled.section`
  padding: var(--section-y) 0;
  background: var(--bg-secondary);
  border-top: 1px solid var(--border-default);

  @media (max-width: 768px) { padding: var(--section-y-sm) 0; }
`;

const BlogSectionHeading = styled(SectionHeading)`
  margin-bottom: var(--spacing-4);
`;

const BlogSubtitle = styled.p`
  font-size: var(--text-base);
  color: var(--text-secondary);
  max-width: 58ch;
  margin: 0 0 var(--spacing-8);

  @media (min-width: 769px) {
    margin-left: calc(200px + var(--spacing-6));
  }
`;

const BlogList = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: var(--spacing-10);
  border-top: 1px solid var(--border-default);
`;

const BlogActions = styled.div`
  display: flex;
  justify-content: flex-start;
`;

/* ─── Animation variants ──────────────────────────────────────────────────── */

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.05, delayChildren: 0.04 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease: [0.22, 1, 0.36, 1] },
  },
};

/* ─── Component ───────────────────────────────────────────────────────────── */

const HOME_FEATURED_SLUGS = [
  'buildwise-ai',
  'invisiovault-web',
  'bar-desktop',
  'bar-web',
  'sortify',
  'netplus',
] as const;

const PROJECT_MARK_STYLES: Partial<Record<string, { bg: string; fit: 'cover' | 'contain'; pad?: boolean }>> = {
  'invisiovault-web': { bg: '#000000', fit: 'contain' },
  'bar-desktop': { bg: '#000000', fit: 'contain' },
  'bar-web': { bg: 'var(--media-plate-bg)', fit: 'contain', pad: true },
  sortify: { bg: '#D8D4CE', fit: 'cover' },
  netplus: { bg: 'var(--media-plate-bg)', fit: 'contain', pad: true },
};

const ProjectLogoMark: React.FC<{ project: Project }> = ({ project }) => {
  if (!project.image) return null;
  const style = PROJECT_MARK_STYLES[project.slug] ?? { bg: 'var(--media-plate-bg)', fit: 'contain' as const };
  return (
    <ProductMark className="product-mark" $bg={style.bg} $fit={style.fit} $pad={style.pad} aria-hidden="true">
      <img
        src={project.image}
        srcSet={project.imageSrcSet}
        sizes="40px"
        alt=""
        width={40}
        height={40}
        loading="lazy"
        decoding="async"
      />
    </ProductMark>
  );
};

const ProjectExternalLinks: React.FC<{ project: Project }> = ({ project }) => (
  <ExternalActions>
    <InlineLink
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${project.title} — Code (GitHub)`}
    >
      <GitHubSVG /> Code
    </InlineLink>
    {project.liveDemo && (
      <InlineLink
        href={project.liveDemo}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.title} — Live Demo`}
      >
        <ExternalSVG /> Demo
      </InlineLink>
    )}
    {project.download && !project.liveDemo && (
      <InlineLink
        href={project.download}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Download ${project.title}`}
      >
        <DownloadSVG /> Download
      </InlineLink>
    )}
  </ExternalActions>
);

const Home: React.FC = () => {
  const [showResumePreview, setShowResumePreview] = useState(false);
  const [hasRequestedPreview, setHasRequestedPreview] = useState(false);
  const { posts: allBlogPosts, loading: loadingBlog, error: blogError } = useDevtoPosts();
  const blogPosts = allBlogPosts.slice(0, 3);

  const handlePreviewChange = (previewing: boolean) => {
    setShowResumePreview(previewing);
    if (previewing) setHasRequestedPreview(true);
  };

  const featuredProjects = HOME_FEATURED_SLUGS
    .map(slug => projectsData.find((p: Project) => p.slug === slug))
    .filter((p): p is Project => Boolean(p));
  const flagshipProject = featuredProjects[0];
  const pairProjects = featuredProjects.slice(1, 3);
  const trioProjects = featuredProjects.slice(3, 6);

  const platformCount = PROJECT_CATEGORIES.length - 1;

  return (
    <>
      <SEO
        title="Rolan Lobo — Full-Stack, Systems & Security Developer"
        image={OG_IMAGE}
        url={`${SITE_URL}/`}
      />

      <Helmet>
        <link
          rel="preload"
          as="image"
          type="image/avif"
          href="/images/Home_dp_450.avif"
          imageSrcSet={`${profileImage150} 150w, ${profileImage300} 300w, ${profileImage450} 450w, ${profileImage600} 600w, ${profileImage900} 900w, ${profileImage} 1673w`}
          imageSizes="(max-width: 640px) 240px, 340px"
          fetchPriority="high"
        />
      </Helmet>

      <HeroSection>
        <Container>
          <m.div variants={containerVariants} initial="hidden" animate="visible">
            <RegisterRow variants={itemVariants}>
              <span>Rolan Lobo</span>
              <span>Full-Stack · Systems · Security · AI</span>
              <span>Karnataka, IN</span>
            </RegisterRow>

            <StatementBlock variants={itemVariants}>
              <Headline>
                I ship secure software.
                <span>Web · Desktop · Mobile.</span>
              </Headline>
            </StatementBlock>

            <HeroMatrix variants={itemVariants}>
              <BriefCell>
                <Subheadline>
                  I build software engineered for real constraints — full-stack web platforms, Rust &amp;
                  Tauri desktop systems, applied AI engines like BuildWise AI, and zero-knowledge
                  privacy tools. Built for ownership, deployed locally or in the cloud.
                </Subheadline>

                <ActionsGroup>
                  <CTAContainer>
                    <Button as={Link} to={ROUTES.PROJECTS} $variant="primary" $size="md">
                      Explore My Work
                    </Button>
                    <Button as={Link} to={ROUTES.CONTACT} $variant="secondary" $size="md">
                      Start a Conversation
                    </Button>
                    <ResumeDownload
                      variant="outline"
                      size="md"
                      showTooltip={false}
                      onPreviewChange={handlePreviewChange}
                    />
                  </CTAContainer>

                  <AvailabilityLine>
                    <StatusSquare aria-hidden="true" />
                    <span>Open to new projects · Remote-friendly · Replies within 24h</span>
                  </AvailabilityLine>
                </ActionsGroup>
              </BriefCell>

              <PortraitCell>
                <PortraitViewport>
                  <ProfileLayer $visible={!showResumePreview}>
                    <img
                      src={profileImage450}
                      srcSet={`${profileImage150} 150w, ${profileImage300} 300w, ${profileImage450} 450w, ${profileImage600} 600w, ${profileImage900} 900w, ${profileImage} 1673w`}
                      sizes="(max-width: 640px) 240px, 340px"
                      alt="Rolan Lobo — Software Developer"
                      fetchPriority="high"
                      loading="eager"
                      decoding="sync"
                      width={450}
                      height={450}
                    />
                  </ProfileLayer>
                  <ResumePreviewLayer $visible={showResumePreview} aria-hidden={!showResumePreview}>
                    {hasRequestedPreview && (
                      <img src="/Rolan_Lobo_Resume.avif" alt="" loading="lazy" decoding="async" />
                    )}
                  </ResumePreviewLayer>
                </PortraitViewport>
                <PortraitCaption>
                  <span>{showResumePreview ? 'Resume Preview' : 'Portrait'}</span>
                  <span>{showResumePreview ? 'PDF · 1 Page' : 'Rolan Lobo'}</span>
                </PortraitCaption>
              </PortraitCell>

              <LedgerCell>
                <LedgerRow>
                  <StatValue>{projectsData.length}</StatValue>
                  <StatLabel>Products Shipped</StatLabel>
                </LedgerRow>
                <LedgerRow>
                  <StatValue>{allBlogPosts.length}</StatValue>
                  <StatLabel>Technical Articles</StatLabel>
                </LedgerRow>
                <LedgerRow>
                  <StatValue>{platformCount}</StatValue>
                  <StatLabel>Platforms</StatLabel>
                </LedgerRow>
              </LedgerCell>
            </HeroMatrix>
          </m.div>
        </Container>
      </HeroSection>

      {/* Selected Work — 3-tier asymmetric architectural grid */}
      {featuredProjects.length > 0 && (
        <FeaturedSection>
          <Container>
            <SectionHeading
              label="Featured Work"
              title="Selected Projects"
              aside={<SectionLink to={ROUTES.PROJECTS}>View all projects →</SectionLink>}
            />

            {flagshipProject && (
              <FlagshipCard>
                <FlagshipSpecPane>
                  <FlagshipIndex>01 / Flagship</FlagshipIndex>
                  <FlagshipCategory>{flagshipProject.category}</FlagshipCategory>
                </FlagshipSpecPane>

                <FlagshipBody>
                  <div>
                    <FlagshipTitle className="flagship-title">
                      <CardTitleLink to={projectPath(flagshipProject.slug)}>
                        {flagshipProject.title}
                      </CardTitleLink>
                    </FlagshipTitle>
                    <FlagshipDesc style={{ marginTop: 'var(--spacing-3)' }}>
                      {flagshipProject.description}
                    </FlagshipDesc>
                  </div>

                  <CardFooter>
                    <TechLine>{flagshipProject.technologies.slice(0, 4).join(' · ')}</TechLine>
                    <CardLinksRow>
                      <ProjectExternalLinks project={flagshipProject} />
                      <ActionCue>
                        Case study
                        <span className="card-arrow" aria-hidden="true">
                          <ArrowRightSVG size={15} />
                        </span>
                      </ActionCue>
                    </CardLinksRow>
                  </CardFooter>
                </FlagshipBody>

                <FlagshipVisual>
                  {flagshipProject.image && (
                    <FlagshipBrandBar className="product-mark" aria-hidden="true">
                      <img
                        src={flagshipProject.image}
                        srcSet={flagshipProject.imageSrcSet}
                        sizes="240px"
                        alt=""
                        width={flagshipProject.imageWidth}
                        height={flagshipProject.imageHeight}
                        loading="eager"
                        decoding="async"
                      />
                    </FlagshipBrandBar>
                  )}
                  {flagshipProject.outcomes && flagshipProject.outcomes.length > 0 && (
                    <FlagshipOutcomesGrid>
                      {flagshipProject.outcomes.slice(0, 4).map(outcome => (
                        <FlagshipOutcomeCell key={outcome.label}>
                          <OutcomeValue>{outcome.value}</OutcomeValue>
                          <OutcomeLabel>{outcome.label}</OutcomeLabel>
                        </FlagshipOutcomeCell>
                      ))}
                    </FlagshipOutcomesGrid>
                  )}
                </FlagshipVisual>
              </FlagshipCard>
            )}

            {pairProjects.length > 0 && (
              <PairGrid>
                {pairProjects.map((project, idx) => (
                  <PairItem key={project.id}>
                    <PairHeader>
                      <span>0{idx + 2}</span>
                      <span>{project.category}</span>
                    </PairHeader>
                    <TitleRow>
                      <ProjectLogoMark project={project} />
                      <PairTitle className="pair-title">
                        <CardTitleLink to={projectPath(project.slug)}>
                          {project.title}
                        </CardTitleLink>
                      </PairTitle>
                    </TitleRow>
                    <PairDesc>{project.description}</PairDesc>
                    <CardFooter>
                      <TechLine>{project.technologies.slice(0, 3).join(' · ')}</TechLine>
                      <CardLinksRow>
                        <ProjectExternalLinks project={project} />
                        <ActionCue>
                          Case study
                          <span className="card-arrow" aria-hidden="true">
                            <ArrowRightSVG size={15} />
                          </span>
                        </ActionCue>
                      </CardLinksRow>
                    </CardFooter>
                  </PairItem>
                ))}
              </PairGrid>
            )}

            {trioProjects.length > 0 && (
              <TrioGrid>
                {trioProjects.map((project, idx) => (
                  <TrioItem key={project.id}>
                    <TrioTop>
                      <span>0{idx + 4}</span>
                      <span>{project.category}</span>
                    </TrioTop>
                    <TitleRow>
                      <ProjectLogoMark project={project} />
                      <TrioTitle className="trio-title">
                        <CardTitleLink to={projectPath(project.slug)}>
                          {project.title}
                        </CardTitleLink>
                      </TrioTitle>
                    </TitleRow>
                    <TrioDesc>{project.description}</TrioDesc>
                    <CardFooter>
                      <TechLine>{project.technologies.slice(0, 3).join(' · ')}</TechLine>
                      <CardLinksRow>
                        <ProjectExternalLinks project={project} />
                        <ActionCue aria-hidden="true">
                          <span className="card-arrow">
                            <ArrowRightSVG size={15} />
                          </span>
                        </ActionCue>
                      </CardLinksRow>
                    </CardFooter>
                  </TrioItem>
                ))}
              </TrioGrid>
            )}
          </Container>
        </FeaturedSection>
      )}

      {/* Technical Writing */}
      {!loadingBlog && !blogError && blogPosts.length > 0 && (
        <BlogSection>
          <Container>
            <BlogSectionHeading
              label="Writing"
              title="Technical Writing"
              aside={<SectionLink to={ROUTES.BLOG}>All articles →</SectionLink>}
            />
            <BlogSubtitle>{BLOG_INTRO}</BlogSubtitle>

            <BlogList>
              {blogPosts.map((post) => (
                <BlogCard key={post.id} post={post} />
              ))}
            </BlogList>

            <BlogActions>
              <Button as={Link} to={ROUTES.BLOG} $variant="outline" $size="md">
                Read My Technical Writing →
              </Button>
            </BlogActions>
          </Container>
        </BlogSection>
      )}
    </>
  );
};

export default Home;
