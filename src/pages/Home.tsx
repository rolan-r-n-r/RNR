import React, { useState } from 'react';
import styled, { keyframes } from 'styled-components';
import { m, Variants } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Container, Button, SectionHeading, TechPill } from '../components/layout/primitives';
import SEO from '../components/SEO';
import { projectsData, PROJECT_CATEGORIES, projectPath } from '../data/projects';
import type { Project } from '../data/projects';
import { glassSurface } from '../styles/surfaces';
import DecryptText from '../components/DecryptText';
import { CategoryIcon, ArrowUpRightSVG } from '../components/icons';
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

/* ─── Hero ────────────────────────────────────────────────────────────────── */

/* Navbar-clearance offset for the hero top padding (fixed header height). */
const HERO_TOP = 'calc(var(--spacing-32) + var(--spacing-px) * 2)'; /* 130px */

const HeroSection = styled.section`
  min-height: 100svh;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
  padding-top: ${HERO_TOP};
  padding-bottom: ${HERO_TOP};

  @media (min-width: 1024px) and (max-width: 1280px) {
    padding-bottom: var(--spacing-10);
  }

  @media (max-width: 1024px) {
    display: block;
    min-height: 0;
    min-height: unset;
    max-height: none;
    height: auto;
    padding-top: calc(var(--spacing-24) + var(--spacing-6)); /* 120px */
    padding-bottom: var(--spacing-4);
    overflow-x: clip;
  }

  @media (max-width: 640px) {
    padding-top: calc(var(--spacing-24) + var(--spacing-1)); /* 100px */
  }
`;

const HeroContent = styled(Container)`
  display: grid;
  grid-template-columns: 1.35fr 0.65fr;
  gap: var(--spacing-12);
  align-items: start;
  z-index: 2;
  position: relative;
  width: 100%;

  @media (min-width: 968px) and (max-width: 1280px) {
    gap: var(--spacing-8);
    grid-template-columns: 1.3fr 0.7fr;
  }

  @media (max-width: 968px) {
    display: flex;
    flex-direction: column-reverse;
    text-align: center;
    gap: var(--spacing-6);
    padding-bottom: var(--spacing-8);
  }

  @media (max-width: 640px) {
    gap: var(--spacing-4);
    padding-bottom: var(--spacing-6);
  }
`;

const TextContent = styled(m.div)`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  width: 100%;
  overflow: hidden;

  @media (max-width: 968px) {
    align-items: center;
  }
`;

const ProfileImageContainer = styled(m.div)`
  width: 100%;
  max-width: 460px;
  aspect-ratio: 1;
  position: relative;
  margin: 0 auto;
  /* Text column top-aligns; centre the portrait against it so it doesn't
     float against the nav with dead space below. */
  align-self: center;
  transform: translateY(-14px);

  /* Accent frame — L-brackets on the top-left + bottom-right corners only.
     Deliberate asymmetry that echoes the mono micro-label system. */
  &::before,
  &::after {
    content: '';
    position: absolute;
    width: 30px;
    height: 30px;
    border: 1.5px solid var(--accent-primary);
    pointer-events: none;
    z-index: 3;
  }

  &::before {
    top: -10px;
    left: -10px;
    border-right: none;
    border-bottom: none;
    border-top-left-radius: 5px;
  }

  &::after {
    bottom: -10px;
    right: -10px;
    border-left: none;
    border-top: none;
    border-bottom-right-radius: 5px;
  }

  @media (min-width: 968px) and (max-width: 1280px) {
    max-width: 340px;
    transform: translateY(-8px);
  }

  @media (max-width: 968px) {
    width: 240px;
    margin-bottom: var(--spacing-2);
    transform: none; /* recentre when stacked */
  }

  @media (max-width: 480px) { width: 200px; }
`;

/* Mono coordinate ticks that sit against the accent corners. */
const FrameTag = styled.span`
  position: absolute;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent-text);
  opacity: 0.9;
  pointer-events: none;
  z-index: 3;
  white-space: nowrap;

  @media (max-width: 480px) { display: none; }
`;

const FrameTagTL = styled(FrameTag)`
  top: -9px;
  left: 26px;
`;

const FrameTagBR = styled(FrameTag)`
  bottom: -9px;
  right: 26px;
`;

const StylizedImage = styled.div`
  width: 100%;
  height: 100%;
  border-radius: var(--radius-lg);
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.06);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  position: relative;

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    box-shadow: inset 0 0 20px rgba(0, 0, 0, 0.4);
    pointer-events: none;
    z-index: 2;
  }
`;

const ProfileLayer = styled.div<{ $visible: boolean }>`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: ${props => props.$visible ? 1 : 0};
  pointer-events: ${props => props.$visible ? 'auto' : 'none'};
  transition: opacity 0.3s ease;
  z-index: 1;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
  }

  &:hover img { transform: scale(1.04); }
`;

const ResumePreviewLayer = styled.div<{ $visible: boolean }>`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: ${props => props.$visible ? 1 : 0};
  pointer-events: ${props => props.$visible ? 'auto' : 'none'};
  transition: opacity 0.3s ease;
  z-index: 1;
`;

const ResumePreviewContainer = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: var(--bg-overlay);
  padding: 20px;

  img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
    border-radius: var(--radius-md);
  }
`;

const ResumeHintText = styled.div`
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  color: var(--accent-text);
  font-size: 12px;
  text-align: center;
  background: rgba(0, 0, 0, 0.8);
  padding: 10px 18px;
  border-radius: var(--radius-lg);
  z-index: 10;
  border: 1px solid var(--accent-border);
  font-weight: 500;
  letter-spacing: 0.5px;
  pointer-events: none;
  white-space: nowrap;
`;

const RolePill = styled(m.div)`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
  padding: var(--spacing-2) var(--spacing-5);
  background: var(--accent-subtle);
  border: 1px solid var(--accent-border);
  border-radius: var(--radius-lg);
  margin-bottom: var(--spacing-4);

  @media (min-width: 968px) and (max-width: 1280px) {
    margin-bottom: var(--spacing-3);
  }
`;

const RoleText = styled.span`
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  color: var(--accent-text);
  letter-spacing: 0.03em;
`;

const Headline = styled(m.h1)`
  font-size: clamp(2rem, 4.5vw, 4.5rem);
  font-weight: var(--font-extrabold);
  line-height: 1.08;
  letter-spacing: -0.035em;
  margin-bottom: var(--spacing-5);
  color: var(--dark-50);

  @media (min-width: 968px) and (max-width: 1280px) {
    font-size: clamp(2rem, 3.8vw, 3.5rem);
    margin-bottom: var(--spacing-4);
  }

  /* Second line uses the neutral hierarchy — dimmed, not gradient-filled.
     Emphasis comes from weight + color contrast, not a colored gradient. */
  span {
    color: var(--dark-400);
    font-weight: var(--font-bold);
  }
`;

const Subheadline = styled(m.p)`
  font-size: clamp(0.95rem, 1.5vw, 1.15rem);
  color: var(--dark-400);
  line-height: 1.7;
  max-width: 520px;
  margin-bottom: var(--spacing-8);

  @media (min-width: 968px) and (max-width: 1280px) {
    font-size: 1rem;
    line-height: 1.65;
    margin-bottom: var(--spacing-8);
    max-width: 480px;
  }

  @media (max-width: 968px) {
    font-size: clamp(0.95rem, 2.5vw, 1.1rem);
    max-width: 100%;
    margin-bottom: var(--spacing-8);
    padding: 0 var(--spacing-2);
  }

  @media (max-width: 480px) {
    font-size: 0.95rem;
    margin-bottom: var(--spacing-6);
    padding: 0;
  }
`;

const CTAContainer = styled(m.div)`
  display: flex;
  gap: var(--spacing-3);
  align-items: center;
  flex-wrap: wrap;
  align-content: flex-start;

  @media (max-width: 968px) {
    justify-content: center;
    align-content: center;
  }

  @media (max-width: 480px) {
    flex-direction: column;
    width: 100%;
    gap: var(--spacing-3);

    > a, > button, > div {
      width: 100%;
      text-align: center;
      justify-content: center;
    }
  }
`;

const dotPulse = keyframes`
  0%, 100% { transform: scale(1); opacity: 0.6; }
  50%       { transform: scale(2.2); opacity: 0; }
`;

const StatusDot = styled.span`
  position: relative;
  display: inline-block;
  width: 8px;
  height: 8px;
  flex-shrink: 0;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: var(--success);
    border-radius: 50%;
  }

  &::after {
    content: '';
    position: absolute;
    inset: -2px;
    background: rgba(34, 197, 94, 0.4);
    border-radius: 50%;
    animation: ${dotPulse} 2.4s ease-in-out infinite;
  }

  @media (prefers-reduced-motion: reduce) {
    &::after { animation: none; }
  }
`;

const AvailabilityBadge = styled(m.div)`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
  font-size: var(--text-sm);
  color: var(--dark-400);
  font-weight: var(--font-medium);
  margin-top: var(--spacing-6);
  overflow: hidden;
  padding: 2px 0;

  @media (min-width: 968px) and (max-width: 1280px) {
    margin-top: var(--spacing-6);
    font-size: var(--text-xs);
  }

  @media (max-width: 968px) {
    justify-content: center;
    margin-top: var(--spacing-6);
  }

  @media (max-width: 480px) { font-size: var(--text-xs); }
`;

/* ─── Stats bar ───────────────────────────────────────────────────────────── */

const StatsBar = styled(m.div)`
  ${glassSurface}
  border-radius: var(--radius-2xl);
  position: relative;
  max-width: 100%;
  margin: var(--spacing-12) auto 0;
  padding: var(--spacing-5) var(--spacing-6);
  z-index: 10;

  @media (max-width: 640px) {
    margin-top: var(--spacing-10);
    padding: var(--spacing-4) var(--spacing-3);
  }
`;

const StatsContent = styled(Container)`
  display: flex;
  justify-content: space-evenly;
  align-items: center;
  gap: var(--spacing-8);

  @media (max-width: 768px) { gap: var(--spacing-6); }

  @media (max-width: 640px) {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--spacing-4);
    text-align: center;
  }

  @media (max-width: 480px) { gap: var(--spacing-3); }
`;

const StatItem = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-1);
  min-width: 100px;

  @media (max-width: 640px) {
    min-width: 0;
    width: 100%;
  }
`;

/* The hero stats are numbers, not section headings — keeping them out of the
   heading outline stops assistive tech announcing a skipped level. */
const StatValue = styled.span`
  font-size: var(--text-4xl);
  font-weight: var(--font-bold);
  color: var(--dark-100);
  line-height: 1;
  white-space: nowrap;

  @media (max-width: 768px) { font-size: var(--text-3xl); }
  @media (max-width: 640px) { font-size: var(--text-2xl); }
`;

const StatLabel = styled.span`
  font-size: var(--text-sm);
  color: var(--dark-400);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  white-space: nowrap;

  @media (max-width: 768px) { font-size: var(--text-xs); letter-spacing: var(--tracking-wide); }
  @media (max-width: 640px) { font-size: var(--text-2xs); letter-spacing: var(--tracking-wide); white-space: normal; }
`;

/* ─── Featured projects strip ─────────────────────────────────────────────── */

const FeaturedSection = styled.section`
  padding: var(--spacing-20) 0;

  @media (max-width: 768px) { padding: var(--spacing-16) 0; }
`;

const SectionLink = styled(Link)`
  font-size: var(--text-sm);
  color: var(--dark-400);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  min-height: 32px;
  padding: var(--spacing-1) 0;
  transition: color var(--transition-fast);

  &:hover { color: var(--accent-text); }
`;

const FeaturedGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--spacing-4);

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: var(--spacing-3);
  }
`;

const FeaturedCard = styled(Link)`
  ${glassSurface}
  padding: var(--spacing-6);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
  transition: border-color 0.25s ease, background 0.25s ease;
  text-decoration: none;

  &:hover {
    border-color: var(--accent-border);
    background: var(--bg-overlay);
  }
`;

const FeaturedCardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-3);
`;

const FeaturedCardMeta = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
`;

const FeaturedCardCategory = styled.span`
  font-size: 0.7rem;
  font-weight: var(--font-medium);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--dark-500);
`;

const FeaturedCardIcon = styled.span`
  font-size: 1.1rem;
  line-height: 1;
`;

const FeaturedCardTitle = styled.h3`
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  color: var(--dark-100);
  line-height: 1.3;
  letter-spacing: -0.01em;
`;

const FeaturedCardDescription = styled.p`
  font-size: var(--text-sm);
  color: var(--dark-400);
  line-height: 1.65;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const FeaturedCardTech = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-2);
  margin-top: auto;
`;

const ArrowIcon = styled.span`
  font-size: var(--text-lg);
  color: var(--dark-600);
  transition: color 0.2s ease, transform 0.2s ease;
  flex-shrink: 0;

  ${FeaturedCard}:hover & {
    color: var(--accent-primary);
    transform: translate(2px, -2px);
  }
`;

/* ─── Blog section ────────────────────────────────────────────────────────── */

const BlogSection = styled.section`
  padding: var(--spacing-20) 0;
  position: relative;

  @media (max-width: 1024px) { padding: var(--section-y-sm) 0; }
  @media (max-width: 640px)  { padding: var(--section-y-sm) 0; }
`;

const BlogSubtitle = styled(m.p)`
  font-size: var(--text-base);
  color: var(--dark-400);
  max-width: 60ch;
  margin: 0 0 var(--spacing-10);
`;

const BlogList = styled.div`
  display: flex;
  flex-direction: column;
  margin-bottom: var(--spacing-10);
`;

const ViewAllButton = styled(Button)`
  margin: 0 auto;
  display: block;
`;

/* ─── Animation variants ──────────────────────────────────────────────────── */

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.1 }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 50, damping: 20 }
  }
};

/* ─── Component ───────────────────────────────────────────────────────────── */

const Home: React.FC = () => {
  const [showResumePreview, setShowResumePreview] = useState(false);
  const [hasRequestedPreview, setHasRequestedPreview] = useState(false);
  const { posts: blogPosts, loading: loadingBlog, error: blogError } = useDevtoPosts(3);

  const handlePreviewChange = (previewing: boolean) => {
    setShowResumePreview(previewing);
    if (previewing) setHasRequestedPreview(true);
  };

  /* Keep the Home showcase grid symmetrical (6 cards = 3x2); /projects displays all featured work. */
  const featuredProjects = projectsData.filter((p: Project) => p.featured).slice(0, 6);
  const yearsBuilding = new Date().getFullYear() - CODING_START_YEAR;
  const platformCount = PROJECT_CATEGORIES.length - 1;

  return (
    <>
      <SEO
        title="Rolan Lobo — Software, Rust & Security Developer"
        description="Portfolio of Rolan Lobo — software developer building Rust & Tauri desktop apps, AES-256 privacy tools, and AI-assisted planning systems. Open to remote roles."
        image={OG_IMAGE}
        url={`${SITE_URL}/`}
      />

      {/* Preload the LCP hero image on the home route. */}
      <Helmet>
        <link
          rel="preload"
          as="image"
          type="image/avif"
          href="/images/Home_dp_450.avif"
          imageSrcSet={`${profileImage150} 150w, ${profileImage300} 300w, ${profileImage450} 450w, ${profileImage600} 600w, ${profileImage900} 900w, ${profileImage} 1673w`}
          imageSizes="(max-width: 968px) 280px, 450px"
          fetchPriority="high"
        />
      </Helmet>

      <HeroSection>
        <HeroContent
          as={m.div}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <TextContent>
            <RolePill variants={itemVariants}>
              <RoleText>Software Developer · Privacy, Systems &amp; AI Tools</RoleText>
            </RolePill>

            <Headline variants={itemVariants}>
              I ship secure software.<br />
              <span>Web · Desktop · Mobile.</span>
            </Headline>

            <Subheadline variants={itemVariants}>
              I build software that doesn't overshare — file encryption tools, zero-knowledge sharing
              platforms, privacy-first desktop apps, and AI-assisted planning engines like BuildWise
              AI. Web, Windows and Android, with security at every layer.
            </Subheadline>

            <CTAContainer variants={itemVariants}>
              <Button as={Link} to={ROUTES.PROJECTS} $variant="primary" $size="md">
                Explore My Work
              </Button>
              <Button as={Link} to={ROUTES.CONTACT} $variant="secondary" $size="md">
                Start a Conversation
              </Button>
              {/* Preview reveals smoothly on hover (mouse) or when the download control
                  inside receives focus (keyboard). */}
              <ResumeDownload
                variant="outline"
                size="md"
                showTooltip={false}
                onPreviewChange={handlePreviewChange}
              />
            </CTAContainer>

            <AvailabilityBadge variants={itemVariants}>
              <StatusDot aria-hidden="true" />
              <span>Open to new projects · Remote-friendly · Replies within 24h</span>
            </AvailabilityBadge>
          </TextContent>

          <ProfileImageContainer variants={itemVariants}>
            <FrameTagTL aria-hidden="true">0x00</FrameTagTL>
            <FrameTagBR aria-hidden="true">EOF</FrameTagBR>
            <StylizedImage>
              <ProfileLayer $visible={!showResumePreview}>
                <img
                  src={profileImage450}
                  srcSet={`${profileImage150} 150w, ${profileImage300} 300w, ${profileImage450} 450w, ${profileImage600} 600w, ${profileImage900} 900w, ${profileImage} 1673w`}
                  sizes="(max-width: 968px) 280px, 450px"
                  alt="Rolan Lobo — Software Developer"
                  fetchPriority="high"
                  loading="eager"
                  decoding="sync"
                  width={450}
                  height={450}
                />
              </ProfileLayer>
              <ResumePreviewLayer $visible={showResumePreview} aria-hidden={!showResumePreview}>
                <ResumePreviewContainer>
                  {hasRequestedPreview && (
                    <img src="/Resume_preview.avif" alt="Resume Preview" loading="lazy" decoding="async" />
                  )}
                </ResumePreviewContainer>
                <ResumeHintText>Click button to download full resume</ResumeHintText>
              </ResumePreviewLayer>
            </StylizedImage>
          </ProfileImageContainer>
        </HeroContent>

        <StatsBar
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <StatsContent>
            <StatItem>
              <StatValue>{projectsData.length}</StatValue>
              <StatLabel>Products Shipped</StatLabel>
            </StatItem>
            <StatItem>
              <StatValue>{yearsBuilding}+</StatValue>
              <StatLabel>Years Building</StatLabel>
            </StatItem>
            <StatItem>
              <StatValue>{platformCount}</StatValue>
              <StatLabel>Platforms</StatLabel>
            </StatItem>
          </StatsContent>
        </StatsBar>
      </HeroSection>

      {/* Featured Projects */}
      {featuredProjects.length > 0 && (
        <FeaturedSection>
          <Container>
            <SectionHeading
              label="Featured Work"
              title="Selected Projects"
              aside={<SectionLink to={ROUTES.PROJECTS}>View all projects →</SectionLink>}
            />

            <FeaturedGrid>
              {featuredProjects.map((project: Project, index: number) => (
                <m.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.08 }}
                >
                  <FeaturedCard to={projectPath(project.slug)}>
                    <FeaturedCardHeader>
                      <FeaturedCardMeta>
                        <FeaturedCardIcon aria-hidden="true">
                        <CategoryIcon category={project.category} />
                      </FeaturedCardIcon>
                        <FeaturedCardCategory>{project.category}</FeaturedCardCategory>
                      </FeaturedCardMeta>
                      <ArrowIcon aria-hidden="true">
                        <ArrowUpRightSVG size={18} />
                      </ArrowIcon>
                    </FeaturedCardHeader>

                    <FeaturedCardTitle>
                      <DecryptText text={project.title} />
                    </FeaturedCardTitle>
                    <FeaturedCardDescription>{project.description}</FeaturedCardDescription>

                    <FeaturedCardTech>
                      {project.technologies.slice(0, 4).map((tech: string) => (
                        <TechPill key={tech}>{tech}</TechPill>
                      ))}
                    </FeaturedCardTech>
                  </FeaturedCard>
                </m.div>
              ))}
            </FeaturedGrid>
          </Container>
        </FeaturedSection>
      )}

      {/* Blog */}
      {!loadingBlog && !blogError && blogPosts.length > 0 && (
        <BlogSection>
          <Container>
            <SectionHeading label="Writing" title="Technical Writing" />
            <BlogSubtitle
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              {BLOG_INTRO}
            </BlogSubtitle>

            <BlogList>
              {blogPosts.map((post, index) => (
                <m.div
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <BlogCard post={post} />
                </m.div>
              ))}
            </BlogList>

            <ViewAllButton as={Link} to={ROUTES.BLOG} $variant="outline" $size="md">
              Read My Technical Writing →
            </ViewAllButton>
          </Container>
        </BlogSection>
      )}
    </>
  );
};

export default Home;
