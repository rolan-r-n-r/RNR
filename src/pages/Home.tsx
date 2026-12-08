import React, { useState } from 'react';
import styled from 'styled-components';
import { m, Variants } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Container, Button, SectionHeading, RegisterRow } from '../components/layout/primitives';
import SEO from '../components/SEO';
import { projectsData, PROJECT_CATEGORIES, projectPath } from '../data/projects';
import type { Project } from '../data/projects';
import { ArrowRightSVG } from '../components/icons';
import { useDevtoPosts } from '../hooks/useDevtoPosts';
import { BLOG_INTRO, CODING_START_YEAR, OG_IMAGE, SITE_URL } from '../utils/site';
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
    order: -1;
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
    max-height: 84%;
    object-fit: contain;
    border: 1px solid var(--border-default);
  }
`;

const ResumeHintText = styled.span`
  margin-top: var(--spacing-3);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--accent-text);
  letter-spacing: var(--tracking-wide);
  text-transform: uppercase;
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
const FlagshipCard = styled(Link)`
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr) 360px;
  background: var(--bg-raised);
  border: 1px solid var(--border-default);
  text-decoration: none;
  margin-bottom: var(--spacing-8);
  transition: border-color var(--transition-fast);

  &:hover {
    border-color: var(--text-primary);
  }

  &:hover .flagship-title { color: var(--accent-text); }
  &:hover .flagship-arrow { transform: translateX(3px); color: var(--accent-primary); }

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

const FlagshipMetaRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-4);
  flex-wrap: wrap;
  padding-top: var(--spacing-4);
  border-top: 1px solid var(--hairline);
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

  .flagship-arrow {
    display: inline-flex;
    transition: transform var(--transition-fast), color var(--transition-fast);
  }
`;

const FlagshipVisual = styled.div<{ $contain?: boolean }>`
  border-left: 1px solid var(--border-default);
  background: ${props => (props.$contain ? 'var(--media-plate-bg)' : 'var(--bg-secondary)')};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${props => (props.$contain ? 'var(--spacing-6)' : '0')};
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: ${props => (props.$contain ? 'contain' : 'cover')};
    mix-blend-mode: ${props => (props.$contain ? 'multiply' : 'normal')};
  }

  @media (max-width: 768px) {
    order: -1;
    border-left: none;
    border-bottom: 1px solid var(--border-default);
    aspect-ratio: 16 / 9;
  }
`;

/* Tier 2: Paired 2-Column Illustrated Projects */
const PairGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  border-top: 1px solid var(--border-default);
  border-bottom: 1px solid var(--border-default);

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const PairItem = styled(Link)`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
  padding: var(--spacing-8) var(--spacing-8) var(--spacing-8) 0;
  text-decoration: none;
  transition: background var(--transition-fast);

  & + & {
    border-left: 1px solid var(--border-default);
    padding: var(--spacing-8) 0 var(--spacing-8) var(--spacing-8);
  }

  &:hover .pair-title { color: var(--accent-text); }
  &:hover .pair-arrow { color: var(--accent-primary); transform: translateX(3px); }

  @media (max-width: 768px) {
    padding: var(--spacing-6) 0;

    & + & {
      border-left: none;
      border-top: 1px solid var(--border-default);
      padding: var(--spacing-6) 0;
    }
  }
`;

const PairMedia = styled.div<{ $contain?: boolean }>`
  aspect-ratio: 16 / 9;
  border: 1px solid var(--border-default);
  background: ${props => (props.$contain ? 'var(--media-plate-bg)' : 'var(--bg-raised)')};
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${props => (props.$contain ? 'var(--spacing-5)' : '0')};

  img {
    width: 100%;
    height: 100%;
    object-fit: ${props => (props.$contain ? 'contain' : 'cover')};
    mix-blend-mode: ${props => (props.$contain ? 'multiply' : 'normal')};
    transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
  }

  ${PairItem}:hover & img { transform: scale(1.02); }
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

const TrioItem = styled(Link)`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
  padding: var(--spacing-7) var(--spacing-6) var(--spacing-7) 0;
  text-decoration: none;

  & + & {
    border-left: 1px solid var(--border-default);
    padding: var(--spacing-7) var(--spacing-6);
  }

  &:last-child {
    padding-right: 0;
  }

  &:hover .trio-title { color: var(--accent-text); }
  &:hover .trio-arrow { color: var(--accent-primary); transform: translateX(3px); }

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

const TrioBottom = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-3);
  margin-top: var(--spacing-2);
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

const Home: React.FC = () => {
  const [showResumePreview, setShowResumePreview] = useState(false);
  const [hasRequestedPreview, setHasRequestedPreview] = useState(false);
  const { posts: blogPosts, loading: loadingBlog, error: blogError } = useDevtoPosts(3);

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

  const yearsBuilding = new Date().getFullYear() - CODING_START_YEAR;
  const platformCount = PROJECT_CATEGORIES.length - 1;

  return (
    <>
      <SEO
        title="Rolan Lobo — Full-Stack, Systems & Security Developer"
        description="Full-stack web platforms, Rust & Tauri systems, applied AI tools, and security-first software — local when privacy matters, cloud when scale makes sense."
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
                      <img src="/RolanLobo_Resume.avif" alt="Resume Preview" loading="lazy" decoding="async" />
                    )}
                    <ResumeHintText>Click button to download PDF</ResumeHintText>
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
                  <StatValue>{yearsBuilding}<em>+</em></StatValue>
                  <StatLabel>Years Building</StatLabel>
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
              <FlagshipCard to={projectPath(flagshipProject.slug)}>
                <FlagshipSpecPane>
                  <FlagshipIndex>01 / Flagship</FlagshipIndex>
                  <FlagshipCategory>{flagshipProject.category}</FlagshipCategory>
                </FlagshipSpecPane>

                <FlagshipBody>
                  <div>
                    <FlagshipTitle className="flagship-title">{flagshipProject.title}</FlagshipTitle>
                    <FlagshipDesc style={{ marginTop: 'var(--spacing-3)' }}>
                      {flagshipProject.description}
                    </FlagshipDesc>
                  </div>

                  <FlagshipMetaRow>
                    <TechLine>{flagshipProject.technologies.slice(0, 4).join(' · ')}</TechLine>
                    <ActionCue>
                      Case study
                      <span className="flagship-arrow" aria-hidden="true">
                        <ArrowRightSVG size={15} />
                      </span>
                    </ActionCue>
                  </FlagshipMetaRow>
                </FlagshipBody>

                {flagshipProject.image && (
                  <FlagshipVisual $contain={flagshipProject.imageFit === 'contain'}>
                    <img
                      src={flagshipProject.image}
                      srcSet={flagshipProject.imageSrcSet}
                      sizes="(max-width: 768px) 100vw, 360px"
                      alt={flagshipProject.title}
                      width={flagshipProject.imageWidth}
                      height={flagshipProject.imageHeight}
                      loading="eager"
                      decoding="async"
                    />
                  </FlagshipVisual>
                )}
              </FlagshipCard>
            )}

            {pairProjects.length > 0 && (
              <PairGrid>
                {pairProjects.map((project, idx) => (
                  <PairItem key={project.id} to={projectPath(project.slug)}>
                    {project.image && (
                      <PairMedia $contain={project.imageFit === 'contain'}>
                        <img
                          src={project.image}
                          srcSet={project.imageSrcSet}
                          sizes="(max-width: 768px) 100vw, 540px"
                          alt={project.title}
                          width={project.imageWidth}
                          height={project.imageHeight}
                          loading="lazy"
                          decoding="async"
                        />
                      </PairMedia>
                    )}
                    <PairHeader>
                      <span>0{idx + 2}</span>
                      <span>{project.category}</span>
                    </PairHeader>
                    <PairTitle className="pair-title">{project.title}</PairTitle>
                    <PairDesc>{project.description}</PairDesc>
                    <TrioBottom>
                      <TechLine>{project.technologies.slice(0, 3).join(' · ')}</TechLine>
                      <span className="pair-arrow" aria-hidden="true" style={{ display: 'inline-flex' }}>
                        <ArrowRightSVG size={16} />
                      </span>
                    </TrioBottom>
                  </PairItem>
                ))}
              </PairGrid>
            )}

            {trioProjects.length > 0 && (
              <TrioGrid>
                {trioProjects.map((project, idx) => (
                  <TrioItem key={project.id} to={projectPath(project.slug)}>
                    <TrioTop>
                      <span>0{idx + 4}</span>
                      <span>{project.category}</span>
                    </TrioTop>
                    <TrioTitle className="trio-title">{project.title}</TrioTitle>
                    <TrioDesc>{project.description}</TrioDesc>
                    <TrioBottom>
                      <TechLine>{project.technologies.slice(0, 3).join(' · ')}</TechLine>
                      <span className="trio-arrow" aria-hidden="true" style={{ display: 'inline-flex' }}>
                        <ArrowRightSVG size={15} />
                      </span>
                    </TrioBottom>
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
