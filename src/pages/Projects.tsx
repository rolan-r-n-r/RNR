import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { m, AnimatePresence } from 'framer-motion';
import { Container, SectionHeading, RegisterRow } from '../components/layout/primitives';
import SEO from '../components/SEO';
import { projectsData, PROJECT_CATEGORIES, projectPath } from '../data/projects';
import type { Project } from '../data/projects';
import { SITE_URL } from '../utils/site';
import { ROUTES } from '../utils/routes';
import { CategoryIcon, GitHubSVG, ExternalSVG, DownloadSVG } from '../components/icons';
import {
  PageWrapper, HeroRow, HeroLeft, PageLabel, PageTitle, PageSubtitle,
  HeroRight, HeroStatsRow, StatBlock, StatNumber, StatLabel, StatSeparator,
  FilterBar, FilterTab, FilterCount,
  FeaturedList, FeaturedItem, FeaturedContent, FeaturedMeta, FeaturedIndex, FeaturedCategoryTag,
  FeaturedTitle, FeaturedProblem, FeaturedBottom, FeaturedTechList,
  FeaturedLinksRow, InlineLink, ViewCaseStudyBtn, FeaturedTitleButton, FeaturedImagePane,
  ImagePlaceholder, PlaceholderIcon, PlaceholderCat,
  ProjectsTableSection, TableFrame, TableHeader, TableHeaderCell, TableBody, TableRow,
  RowTitle, RowIcon, RowTitleText, RowName, RowProblem, RowMobileMeta, RowCategory, RowTech, RowArrow,
} from './projects/styled';

/* Category → display metadata */
const CATEGORY_META: Record<string, { label: string; count: (p: Project[]) => number }> = {
  'All':                 { label: 'All',     count: (p) => p.length },
  'Desktop Application': { label: 'Desktop', count: (p) => p.filter(x => x.category === 'Desktop Application').length },
  'Web Application':     { label: 'Web',     count: (p) => p.filter(x => x.category === 'Web Application').length },
  'Android App':         { label: 'Mobile',  count: (p) => p.filter(x => x.category === 'Android App').length },
};

const PROJECTS_COLLECTION_LD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Software & Security Projects — Rolan Lobo',
  description:
    '12 shipped projects across web, desktop, and Android — featuring BuildWise AI, NetPlus in Rust/Tauri, InvisioVault steganography, and BAR encrypted sharing.',
  url: `${SITE_URL}${ROUTES.PROJECTS}`,
  author: { '@id': `${SITE_URL}/#person` },
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: projectsData.length,
    itemListElement: projectsData.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: project.title,
      url: `${SITE_URL}${projectPath(project.slug)}`,
    })),
  },
});

const ProjectCardImage: React.FC<{ project: Project; eager: boolean }> = ({ project, eager }) => {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [project.image]);

  if (!project.image || errored) {
    return (
      <ImagePlaceholder>
        <PlaceholderIcon aria-hidden="true">
          <CategoryIcon category={project.category} size={36} />
        </PlaceholderIcon>
        <PlaceholderCat>{project.category}</PlaceholderCat>
      </ImagePlaceholder>
    );
  }

  return (
    <>
      {!loaded && (
        <ImagePlaceholder aria-hidden="true">
          <PlaceholderIcon>
            <CategoryIcon category={project.category} size={36} />
          </PlaceholderIcon>
          <PlaceholderCat>{project.category}</PlaceholderCat>
        </ImagePlaceholder>
      )}
      <img
        ref={imgRef}
        src={project.image}
        srcSet={project.imageSrcSet}
        sizes="(max-width: 768px) 100vw, 420px"
        alt=""
        width={project.imageWidth}
        height={project.imageHeight}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setErrored(true)}
        style={{ opacity: loaded ? 1 : 0 }}
      />
    </>
  );
};

const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categoryCounts = useMemo(
    () => Object.fromEntries(
      PROJECT_CATEGORIES.map(cat => [cat, CATEGORY_META[cat]?.count(projectsData) ?? 0])
    ) as Record<string, number>,
    []
  );

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projectsData;
    return projectsData.filter(p => p.category === selectedCategory);
  }, [selectedCategory]);

  const featuredProjects = useMemo(
    () => filteredProjects.filter(p => p.featured),
    [filteredProjects]
  );

  const otherProjects = useMemo(
    () => filteredProjects.filter(p => !p.featured),
    [filteredProjects]
  );

  return (
    <>
      <SEO
        title="Software & Security Projects — Rolan Lobo"
        description="12 shipped projects across web, desktop, and Android — featuring BuildWise AI, NetPlus in Rust/Tauri, InvisioVault steganography, and BAR encrypted sharing."
        keywords="BuildWise AI, Site Feasibility, MapLibre, FastAPI, Steganography, AES-256 Encryption, NetPlus, NetPulse, YT Downloader, Rust, Tauri, InvisioVault, BAR, Sortify, React, Python, Privacy Software, Rolan Lobo"
        url={`${SITE_URL}${ROUTES.PROJECTS}`}
      />

      <Helmet>
        <script type="application/ld+json">{PROJECTS_COLLECTION_LD}</script>
      </Helmet>

      <PageWrapper>
        <Container>

          <RegisterRow
            $compact
            $compactMobile
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <span>03 / ARCHIVE</span>
            <span>SHIPPED SYSTEMS INDEX</span>
            <span>{projectsData.length} BUILDS ACROSS {PROJECT_CATEGORIES.length - 1} PLATFORMS</span>
          </RegisterRow>

          {/* ── Hero ── */}
          <HeroRow>
            <HeroLeft
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42 }}
            >
              <PageLabel>Projects // Index</PageLabel>
              <PageTitle>Work that ships.</PageTitle>
              <PageSubtitle>
                Every project here started with a real problem. The case studies explain the
                decision-making — not just the tech used.
              </PageSubtitle>
            </HeroLeft>

            <HeroRight
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.42, delay: 0.14 }}
            >
              <HeroStatsRow>
                <StatBlock>
                  <StatNumber>{projectsData.length}</StatNumber>
                  <StatLabel>Total Projects</StatLabel>
                </StatBlock>
                <StatSeparator aria-hidden="true" />
                <StatBlock>
                  <StatNumber>{projectsData.filter(p => p.featured).length}</StatNumber>
                  <StatLabel>Featured</StatLabel>
                </StatBlock>
                <StatSeparator aria-hidden="true" />
                <StatBlock>
                  <StatNumber>{PROJECT_CATEGORIES.length - 1}</StatNumber>
                  <StatLabel>Platforms</StatLabel>
                </StatBlock>
              </HeroStatsRow>
            </HeroRight>
          </HeroRow>

          {/* ── Filter bar ── */}
          <FilterBar
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.35, delay: 0.18 }}
          >
            {PROJECT_CATEGORIES.map(cat => (
              <FilterTab
                key={cat}
                $active={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={selectedCategory === cat}
              >
                {CATEGORY_META[cat]?.label ?? cat}
                <FilterCount $active={selectedCategory === cat}>
                  [{String(categoryCounts[cat] ?? 0).padStart(2, '0')}]
                </FilterCount>
              </FilterTab>
            ))}
          </FilterBar>

          <AnimatePresence mode="wait">
            <m.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
            >

              {/* ── Featured projects ── */}
              {featuredProjects.length > 0 && (
                <div>
                  <SectionHeading
                    label="Primary"
                    title="Featured Systems"
                    aside={`${featuredProjects.length} project${featuredProjects.length !== 1 ? 's' : ''}`}
                  />
                  <FeaturedList>
                    {featuredProjects.map((project, i) => {
                      const reversed = i > 0 && i % 2 === 1;
                      return (
                        <FeaturedItem
                          key={project.id}
                          $lead={i === 0}
                          $reversed={reversed}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.3, delay: i * 0.05 }}
                        >
                          <FeaturedContent $reversed={reversed}>
                            <div>
                              <FeaturedMeta>
                                <FeaturedIndex $lead={i === 0}>
                                  {i === 0 ? '01 / Flagship' : `SPEC // ${String(i + 1).padStart(2, '0')}`}
                                </FeaturedIndex>
                                <FeaturedCategoryTag>{project.category}</FeaturedCategoryTag>
                              </FeaturedMeta>
                              <FeaturedTitle $lead={i === 0} style={{ marginTop: 'var(--spacing-3)' }}>
                                <FeaturedTitleButton
                                  as={Link}
                                  to={projectPath(project.slug)}
                                >
                                  {project.title}
                                </FeaturedTitleButton>
                              </FeaturedTitle>
                              <FeaturedProblem style={{ marginTop: 'var(--spacing-3)' }}>
                                {project.caseStudy.problem}
                              </FeaturedProblem>
                            </div>

                            <FeaturedBottom>
                              <FeaturedTechList>
                                {project.technologies.slice(0, 5).join(' · ')}
                              </FeaturedTechList>
                              <FeaturedLinksRow>
                                <InlineLink
                                  href={project.github}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  aria-label={`${project.title} — Code (GitHub)`}
                                  title="Source code"
                                >
                                  <GitHubSVG /> Code
                                </InlineLink>
                                {project.liveDemo && (
                                  <InlineLink
                                    href={project.liveDemo}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`${project.title} — Live Demo`}
                                    title="Live demo"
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
                                    title="Download"
                                  >
                                    <DownloadSVG /> Download
                                  </InlineLink>
                                )}
                                <ViewCaseStudyBtn
                                  as={Link}
                                  to={projectPath(project.slug)}
                                  aria-label={`Read the ${project.title} case study`}
                                >
                                  Case study →
                                </ViewCaseStudyBtn>
                              </FeaturedLinksRow>
                            </FeaturedBottom>
                          </FeaturedContent>

                          <FeaturedImagePane
                            $contain={project.imageFit === 'contain'}
                            $darkContain={project.slug === 'invisiovault-r'}
                            $reversed={reversed}
                          >
                            <ProjectCardImage project={project} eager={i < 3} />
                          </FeaturedImagePane>
                        </FeaturedItem>
                      );
                    })}
                  </FeaturedList>
                </div>
              )}

              {/* ── All / other projects table ── */}
              {otherProjects.length > 0 && (
                <ProjectsTableSection>
                  <SectionHeading
                    label="Catalog"
                    title={featuredProjects.length > 0 ? 'More Projects' : 'All Projects'}
                    aside={`${otherProjects.length} total`}
                  />

                  <TableFrame>
                    <TableHeader>
                      <TableHeaderCell>Project</TableHeaderCell>
                      <TableHeaderCell>Category</TableHeaderCell>
                      <TableHeaderCell>Stack</TableHeaderCell>
                      <TableHeaderCell />
                    </TableHeader>

                    <TableBody>
                      {otherProjects.map((project, i) => (
                        <TableRow
                          key={project.id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.25, delay: i * 0.04 }}
                        >
                          <RowTitle>
                            <RowIcon aria-hidden="true">
                              <CategoryIcon category={project.category} size={16} />
                            </RowIcon>
                            <RowTitleText>
                              <RowName className="row-name">
                                <Link to={projectPath(project.slug)} aria-label={`Read the ${project.title} case study`}>
                                  {project.title}
                                </Link>
                              </RowName>
                              <RowMobileMeta>
                                <span>{project.category}</span>
                                <span aria-hidden="true">·</span>
                                <span>{project.technologies.slice(0, 3).join(' · ')}</span>
                              </RowMobileMeta>
                              <RowProblem>{project.caseStudy.problem}</RowProblem>
                            </RowTitleText>
                          </RowTitle>

                          <RowCategory>{project.category}</RowCategory>

                          <RowTech>{project.technologies.slice(0, 3).join(' · ')}</RowTech>

                          <RowArrow className="row-arrow" aria-hidden="true">→</RowArrow>
                        </TableRow>
                      ))}
                    </TableBody>
                  </TableFrame>
                </ProjectsTableSection>
              )}

              {filteredProjects.length === 0 && (
                <m.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{ textAlign: 'center', padding: 'var(--spacing-20) 0', color: 'var(--text-muted)' }}
                >
                  No projects in this category yet.
                </m.div>
              )}

            </m.div>
          </AnimatePresence>
        </Container>
      </PageWrapper>
    </>
  );
};

export default Projects;
