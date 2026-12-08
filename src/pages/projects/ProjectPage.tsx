import React from 'react';
import { Navigate, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Container } from '../../components/layout/primitives';
import SEO from '../../components/SEO';
import { projectsData, getProjectBySlug, projectPath } from '../../data/projects';
import type { HighlightIconKey, Project } from '../../data/projects';
import { SITE_URL } from '../../utils/site';
import { ROUTES } from '../../utils/routes';
import {
  ArrowLeftSVG,
  ArrowRightSVG,
  CategoryIcon,
  CheckCircleSVG,
  DevToSVG,
  DownloadSVG,
  ExternalSVG,
  FileTextSVG,
  GitHubSVG,
  GlobeSVG,
  LayersSVG,
  SearchSVG,
  ShieldSVG,
  SmartphoneSVG,
  TerminalSVG,
  ZapSVG,
} from '../../components/icons';
import {
  ActionLink,
  BackLink,
  CaseStudyWrapper,
  CategoryBadge,
  ClosingGrid,
  ContrastPanel,
  GroupTitle,
  HeroActions,
  HeroContent,
  HeroDescription,
  HeroSection,
  HeroTitle,
  HighlightBody,
  HighlightCard,
  HighlightIconBox,
  HighlightsGrid,
  LearningsBlock,
  LearningsList,
  LearningsTitle,
  MetaItem,
  MetaStrip,
  MetaTerm,
  MetaValue,
  NarrativeStack,
  NeighbourCard,
  NeighbourDirection,
  NeighbourMeta,
  NeighbourTitle,
  OutcomeLabel,
  OutcomeMetric,
  OutcomeMetricsGrid,
  OutcomeSummary,
  OutcomeSurface,
  OutcomeValue,
  OverviewGrid,
  PanelBody,
  PanelHeader,
  PanelTitle,
  PreviewFrame,
  PreviewStage,
  PrevNextNav,
  ProblemSolutionGrid,
  ResourceHint,
  ResourceLabel,
  ResourceLink,
  ResourceList,
  SectionBand,
  SectionHeading,
  SectionSubheading,
  SnapshotList,
  SnapshotRow,
  SpecHeader,
  SpecList,
  SpecRow,
  SpecStage,
  SpecTag,
  SpecTitle,
  StackAndLinks,
  StatusMarker,
  TechBadge,
  TechBadgeList,
} from './caseStudy.styled';

/* ─── Helpers ─────────────────────────────────────────────────────────────── */

const APPLICATION_TYPE: Record<string, string> = {
  'Web Application': 'WebApplication',
  'Desktop Application': 'DesktopApplication',
  'Android App': 'MobileApplication',
};

const OPERATING_SYSTEM: Record<string, string> = {
  'Web Application': 'Any',
  'Desktop Application': 'Windows',
  'Android App': 'Android',
};

/** Meta descriptions get truncated around 160 characters, so cut on a word. */
function clampDescription(text: string, limit = 158): string {
  if (text.length <= limit) return text;
  const cut = text.slice(0, limit);
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace > 100 ? lastSpace : limit).replace(/[,.;:\s]+$/, '')}…`;
}

function renderHighlightIcon(icon: HighlightIconKey) {
  switch (icon) {
    case 'shield':
      return <ShieldSVG size={18} />;
    case 'layers':
      return <LayersSVG size={18} />;
    case 'file':
      return <FileTextSVG size={18} />;
    case 'terminal':
      return <TerminalSVG size={18} />;
    case 'search':
      return <SearchSVG size={18} />;
    case 'zap':
      return <ZapSVG size={18} />;
    case 'globe':
      return <GlobeSVG size={18} />;
    case 'check':
      return <CheckCircleSVG size={18} />;
    case 'smartphone':
      return <SmartphoneSVG size={18} />;
  }
}

function getPreviewRatio(project: Project): 'square' | 'landscape' | 'banner' {
  if (project.imageFit === 'contain') return 'banner';
  if (project.imageWidth && project.imageHeight && project.imageWidth > project.imageHeight) {
    return 'landscape';
  }
  return 'square';
}

/* ─── Page ────────────────────────────────────────────────────────────────── */

const ProjectPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);

  if (!project) return <Navigate to={ROUTES.PROJECTS} replace />;

  const url = `${SITE_URL}${projectPath(project.slug)}`;
  const title = project.seoTitle ?? `${project.title} — ${project.category} Case Study | Rolan Lobo`;
  const description = project.seoDescription ?? clampDescription(project.description);
  const index = projectsData.findIndex(p => p.slug === project.slug);
  const previous = index > 0 ? projectsData[index - 1] : projectsData[projectsData.length - 1];
  const next = index < projectsData.length - 1 ? projectsData[index + 1] : projectsData[0];

  const paragraphs = project.longDescription.split('\n\n').filter(Boolean);
  const previewRatio = getPreviewRatio(project);
  const learnings = project.learningsList?.length ? project.learningsList : [project.caseStudy.learnings];

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: project.title,
    description: paragraphs[0] ?? project.description,
    applicationCategory: APPLICATION_TYPE[project.category] ?? 'SoftwareApplication',
    operatingSystem: OPERATING_SYSTEM[project.category] ?? 'Any',
    url,
    image: `${SITE_URL}${project.image ?? '/Social_card.jpg'}`,
    author: { '@id': `${SITE_URL}/#person` },
    keywords: project.technologies.join(', '),
    isAccessibleForFree: true,
    ...(project.github ? { codeRepository: project.github } : {}),
    ...(project.download ? { downloadUrl: project.download } : {}),
    ...(project.liveDemo ? { installUrl: project.liveDemo, sameAs: project.liveDemo } : {}),
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Work', item: `${SITE_URL}${ROUTES.PROJECTS}` },
      { '@type': 'ListItem', position: 3, name: project.title, item: url },
    ],
  };

  return (
    <>
      <SEO
        title={title}
        description={description}
        keywords={`${project.title}, ${project.technologies.join(', ')}, Rolan Lobo, ${project.category}`}
        url={url}
      />

      <Helmet>
        <script type="application/ld+json">{JSON.stringify(softwareSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <CaseStudyWrapper>
        <Container>
          <BackLink to={ROUTES.PROJECTS}>
            <ArrowLeftSVG size={15} />
            All work
          </BackLink>

          {/* ── A & B. Hero + Project Preview ── */}
          <HeroSection>
            <HeroContent>
              <CategoryBadge>
                <CategoryIcon category={project.category} size={14} />
                {project.category}
              </CategoryBadge>

              <HeroTitle>{project.title}</HeroTitle>
              <HeroDescription>{project.description}</HeroDescription>

              <HeroActions>
                {project.liveDemo ? (
                  <ActionLink $variant="primary" $size="md" href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                    <ExternalSVG /> Live demo
                  </ActionLink>
                ) : project.download ? (
                  <ActionLink $variant="primary" $size="md" href={project.download} target="_blank" rel="noopener noreferrer">
                    <DownloadSVG /> Download
                  </ActionLink>
                ) : (
                  <ActionLink $variant="primary" $size="md" href={project.github} target="_blank" rel="noopener noreferrer">
                    <GitHubSVG /> Source code
                  </ActionLink>
                )}

                {(project.liveDemo || project.download) && (
                  <ActionLink $variant="secondary" $size="md" href={project.github} target="_blank" rel="noopener noreferrer">
                    <GitHubSVG /> Source code
                  </ActionLink>
                )}

                {project.liveDemo && project.download && (
                  <ActionLink $variant="secondary" $size="md" href={project.download} target="_blank" rel="noopener noreferrer">
                    <DownloadSVG /> Download
                  </ActionLink>
                )}
              </HeroActions>

              <MetaStrip>
                <MetaItem>
                  <MetaTerm>Role</MetaTerm>
                  <MetaValue>{project.meta?.role ?? 'Creator & Engineer'}</MetaValue>
                </MetaItem>
                <MetaItem>
                  <MetaTerm>Platform</MetaTerm>
                  <MetaValue>{project.meta?.platform ?? project.category}</MetaValue>
                </MetaItem>
                <MetaItem>
                  <MetaTerm>Delivery</MetaTerm>
                  <MetaValue>{project.meta?.delivery ?? 'Open Source'}</MetaValue>
                </MetaItem>
              </MetaStrip>
            </HeroContent>

            {project.image ? (
              <PreviewStage $ratio={previewRatio} $lightPlate={previewRatio === 'banner'}>
                <PreviewFrame $ratio={previewRatio} $lightPlate={previewRatio === 'banner'}>
                  <img
                    src={project.image}
                    srcSet={project.imageSrcSet}
                    sizes="(max-width: 768px) 100vw, 480px"
                    alt={`${project.title} — ${project.category} by Rolan Lobo`}
                    width={project.imageWidth ?? 960}
                    height={project.imageHeight ?? 630}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                </PreviewFrame>
              </PreviewStage>
            ) : (
              <SpecStage aria-label="Project architecture summary">
                <SpecHeader>
                  <SpecTitle>Architecture Profile</SpecTitle>
                  <SpecTag>{project.category}</SpecTag>
                </SpecHeader>
                <SpecList>
                  <SpecRow>
                    <dt>Stack</dt>
                    <dd>{project.technologies.slice(0, 3).join(' · ')}</dd>
                  </SpecRow>
                  <SpecRow>
                    <dt>Delivery</dt>
                    <dd>{project.meta?.delivery ?? 'Open Source'}</dd>
                  </SpecRow>
                  {project.outcomes?.slice(0, 3).map(item => (
                    <SpecRow key={item.label}>
                      <dt>{item.label}</dt>
                      <dd>{item.value}</dd>
                    </SpecRow>
                  ))}
                </SpecList>
              </SpecStage>
            )}
          </HeroSection>

          {/* ── C. Overview ── */}
          <SectionBand>
            <SectionHeading>Overview</SectionHeading>
            <OverviewGrid>
              <NarrativeStack>
                {paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </NarrativeStack>

              {project.overview && (
                <SnapshotList>
                  <SnapshotRow>
                    <dt>What it does</dt>
                    <dd>{project.overview.whatItDoes}</dd>
                  </SnapshotRow>
                  <SnapshotRow>
                    <dt>Primary functionality</dt>
                    <dd>{project.overview.primaryFunctionality}</dd>
                  </SnapshotRow>
                  <SnapshotRow>
                    <dt>Target users</dt>
                    <dd>{project.overview.targetUsers}</dd>
                  </SnapshotRow>
                  <SnapshotRow>
                    <dt>Key differentiator</dt>
                    <dd>{project.overview.differentiator}</dd>
                  </SnapshotRow>
                </SnapshotList>
              )}
            </OverviewGrid>
          </SectionBand>

          {/* ── D. Problem & Solution ── */}
          <SectionBand>
            <ProblemSolutionGrid>
              <ContrastPanel>
                <PanelHeader>
                  <StatusMarker aria-hidden="true" />
                  <PanelTitle>The Problem</PanelTitle>
                </PanelHeader>
                <PanelBody>{project.caseStudy.problem}</PanelBody>
              </ContrastPanel>

              <ContrastPanel $accent>
                <PanelHeader>
                  <StatusMarker $accent aria-hidden="true" />
                  <PanelTitle>The Solution</PanelTitle>
                </PanelHeader>
                <PanelBody>{project.caseStudy.solution}</PanelBody>
              </ContrastPanel>
            </ProblemSolutionGrid>
          </SectionBand>

          {/* ── E. Key Features / Technical Highlights ── */}
          {project.highlights && project.highlights.length > 0 && (
            <SectionBand>
              <SectionHeading>Key Capabilities &amp; Technical Highlights</SectionHeading>
              <HighlightsGrid>
                {project.highlights.map(item => (
                  <HighlightCard key={item.title}>
                    <HighlightIconBox aria-hidden="true">
                      {renderHighlightIcon(item.icon)}
                    </HighlightIconBox>
                    <HighlightBody>
                      <SectionSubheading>{item.title}</SectionSubheading>
                      <p>{item.description}</p>
                    </HighlightBody>
                  </HighlightCard>
                ))}
              </HighlightsGrid>
            </SectionBand>
          )}

          {/* ── F. Outcome / Results ── */}
          <SectionBand>
            <SectionHeading>Outcome &amp; Results</SectionHeading>
            <OutcomeSurface>
              {project.outcomes && project.outcomes.length > 0 && (
                <OutcomeMetricsGrid $columns={project.outcomes.length}>
                  {project.outcomes.map(item => (
                    <OutcomeMetric key={item.label}>
                      <OutcomeValue>{item.value}</OutcomeValue>
                      <OutcomeLabel>{item.label}</OutcomeLabel>
                    </OutcomeMetric>
                  ))}
                </OutcomeMetricsGrid>
              )}
              <OutcomeSummary>{project.caseStudy.impact}</OutcomeSummary>
            </OutcomeSurface>
          </SectionBand>

          {/* ── G, H, I. What I Learned + Technology Stack + Engineering Write-up & Links ── */}
          <SectionBand>
            <ClosingGrid>
              <LearningsBlock>
                <LearningsTitle>What I Learned</LearningsTitle>
                <LearningsList>
                  {learnings.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </LearningsList>
              </LearningsBlock>

              <StackAndLinks>
                <div>
                  <GroupTitle>Technology Stack</GroupTitle>
                  <TechBadgeList>
                    {project.technologies.map(tech => (
                      <TechBadge key={tech}>{tech}</TechBadge>
                    ))}
                  </TechBadgeList>
                </div>

                <div>
                  <GroupTitle>Engineering Write-Up &amp; Source</GroupTitle>
                  <ResourceList>
                    {project.articleUrl && (
                      <ResourceLink
                        href={project.articleUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ResourceLabel>
                          <DevToSVG />
                          <span>{project.articleTitle ?? `Read the ${project.title} article on Dev.to`}</span>
                        </ResourceLabel>
                        <ResourceHint>
                          Article <ExternalSVG />
                        </ResourceHint>
                      </ResourceLink>
                    )}

                    <ResourceLink
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ResourceLabel>
                        <GitHubSVG />
                        <span>View source repository on GitHub</span>
                      </ResourceLabel>
                      <ResourceHint>
                        Code <ExternalSVG />
                      </ResourceHint>
                    </ResourceLink>

                    {project.liveDemo && (
                      <ResourceLink
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ResourceLabel>
                          <GlobeSVG />
                          <span>Open live application</span>
                        </ResourceLabel>
                        <ResourceHint>
                          Demo <ExternalSVG />
                        </ResourceHint>
                      </ResourceLink>
                    )}

                    {project.download && (
                      <ResourceLink
                        href={project.download}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ResourceLabel>
                          <DownloadSVG />
                          <span>Download release package</span>
                        </ResourceLabel>
                        <ResourceHint>
                          Release <ExternalSVG />
                        </ResourceHint>
                      </ResourceLink>
                    )}
                  </ResourceList>
                </div>
              </StackAndLinks>
            </ClosingGrid>
          </SectionBand>

          {/* ── J. Previous / Next Project Navigation ── */}
          <PrevNextNav aria-label="More case studies">
            <NeighbourCard to={projectPath(previous.slug)}>
              <NeighbourDirection>
                <ArrowLeftSVG size={14} /> Previous project
              </NeighbourDirection>
              <NeighbourTitle>{previous.title}</NeighbourTitle>
              <NeighbourMeta>{previous.category}</NeighbourMeta>
            </NeighbourCard>

            <NeighbourCard $align="right" to={projectPath(next.slug)}>
              <NeighbourDirection>
                Next project <ArrowRightSVG size={14} />
              </NeighbourDirection>
              <NeighbourTitle>{next.title}</NeighbourTitle>
              <NeighbourMeta>{next.category}</NeighbourMeta>
            </NeighbourCard>
          </PrevNextNav>
        </Container>
      </CaseStudyWrapper>
    </>
  );
};

export default ProjectPage;
