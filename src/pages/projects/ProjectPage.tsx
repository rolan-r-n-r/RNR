import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import styled from 'styled-components';
import { Container } from '../../components/layout/primitives';
import { chipSurface } from '../../styles/surfaces';
import SEO from '../../components/SEO';
import { PageWrapper, PageTitle, PageSubtitle } from './styled';
import { projectsData, getProjectBySlug, projectPath } from '../../data/projects';
import type { Project } from '../../data/projects';
import { SITE_URL } from '../../utils/site';
import { ROUTES } from '../../utils/routes';
import { GitHubSVG, ExternalSVG, DownloadSVG } from '../../components/icons';

/* ─── Styling ─────────────────────────────────────────────────────────────── */

const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
  font-size: var(--text-sm);
  color: var(--dark-400);
  min-height: 36px;
  padding: var(--spacing-1) 0;
  margin: var(--spacing-3) 0 var(--spacing-5);

  &:hover { color: var(--accent-text); }

  @media (max-width: 640px) {
    min-height: 44px;
  }
`;

const Hero = styled.header`
  padding: var(--spacing-10) 0 var(--spacing-8);
  border-bottom: 1px solid var(--hairline);
  margin-bottom: var(--spacing-10);
`;

const Category = styled.p`
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  letter-spacing: var(--tracking-wider);
  text-transform: uppercase;
  color: var(--accent-text);
  margin-bottom: var(--spacing-3);
`;

const Title = styled(PageTitle)`
  margin-bottom: var(--spacing-5);
`;

const Lede = styled(PageSubtitle)`
  max-width: 65ch;
  font-size: var(--text-lg);
  color: var(--dark-400);
`;

const HeroImage = styled.figure<{ $contain?: boolean }>`
  margin: 0 0 var(--spacing-10);
  max-width: 820px;
  border: 1px solid var(--hairline);
  border-radius: var(--radius-xl);
  overflow: hidden;
  background: var(--dark-900);
  padding: ${props => (props.$contain ? 'var(--spacing-6)' : '0')};

  img {
    width: 100%;
    height: auto;
    max-height: 460px;
    object-fit: contain;
    object-position: center;
    display: block;
    margin: 0 auto;
  }
`;

const Section = styled.section`
  padding: var(--spacing-8) 0;
  border-bottom: 1px solid var(--hairline);

  &:last-of-type { border-bottom: none; }
`;

const SectionTitle = styled.h2`
  font-size: var(--text-xs);
  font-weight: var(--font-bold);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--dark-500);
  margin-bottom: var(--spacing-3);
`;

const Prose = styled.p`
  font-size: var(--text-base);
  line-height: 1.8;
  color: var(--dark-300);
  max-width: 58ch;
  white-space: pre-line;
`;

const ArticleLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
  font-size: var(--text-base);
  font-weight: var(--font-medium);
  color: var(--accent-text);
  text-decoration: none;
  line-height: 1.5;

  svg { width: 14px; height: 14px; flex-shrink: 0; }
  &:hover { text-decoration: underline; text-underline-offset: 4px; }
`;

const TechRow = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-2);
  list-style: none;
  padding: 0;
  margin: 0;
`;

const TechTag = styled.li`
  ${chipSurface}
  border-radius: var(--radius-sm);
  padding: 3px 9px;
  font-size: var(--text-xs);
  font-family: var(--font-mono);
  color: var(--dark-400);
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-3);
  padding-top: var(--spacing-8);
`;

const ActionLink = styled.a<{ $primary?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
  padding: 11px 22px;
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  text-decoration: none;
  transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease;

  svg { width: 15px; height: 15px; flex-shrink: 0; }

  ${props => (props.$primary
    ? `background: var(--accent-fill); color: #fff; border: 1px solid transparent;
       &:hover { background: var(--accent-fill-hover); color: #fff; }`
    : `background: transparent; color: var(--dark-300); border: 1px solid var(--border-strong);
       &:hover { border-color: var(--hairline-bright); color: var(--dark-100); }`)}
`;

const PrevNext = styled.nav`
  display: flex;
  justify-content: space-between;
  gap: var(--spacing-4);
  padding-top: var(--spacing-10);
  margin-top: var(--spacing-10);
  border-top: 1px solid var(--hairline);
  flex-wrap: wrap;
`;

const NeighbourLink = styled(Link)<{ $align?: 'right' }>`
  display: flex;
  flex-direction: column;
  gap: 2px;
  text-align: ${props => props.$align ?? 'left'};
  margin-left: ${props => (props.$align === 'right' ? 'auto' : '0')};

  span:first-child {
    font-size: var(--text-2xs);
    letter-spacing: var(--tracking-wider);
    text-transform: uppercase;
    color: var(--dark-600);
  }

  span:last-child {
    font-size: var(--text-sm);
    color: var(--dark-200);
  }

  &:hover span:last-child { color: var(--accent-primary); }
`;

/* ─── Helpers ─────────────────────────────────────────────────────────────── */

const CASE_STUDY_SECTIONS: { key: keyof Project['caseStudy']; label: string }[] = [
  { key: 'problem', label: 'The problem' },
  { key: 'solution', label: 'The solution' },
  { key: 'impact', label: 'Outcome' },
  { key: 'learnings', label: 'What I learned' },
];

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

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: project.title,
    description: project.longDescription.split('\n\n')[0],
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

      <PageWrapper>
        <Container>
          <BackLink to={ROUTES.PROJECTS}>
            <span aria-hidden="true">←</span> All work
          </BackLink>

          <Hero>
            <Category>Case study · {project.category}</Category>
            <Title>{project.title}</Title>
            <Lede>{project.description}</Lede>
          </Hero>

          {project.image && (
            <HeroImage $contain={project.imageFit === 'contain'}>
              <img
                src={project.image}
                srcSet={project.imageSrcSet}
                sizes="(max-width: 768px) 100vw, 820px"
                alt={`${project.title} — ${project.category} by Rolan Lobo`}
                width={project.imageWidth ?? 960}
                height={project.imageHeight ?? 630}
                loading="eager"
                decoding="async"
              />
            </HeroImage>
          )}

          <Section>
            <SectionTitle>Overview</SectionTitle>
            <Prose>{project.longDescription}</Prose>
          </Section>

          {CASE_STUDY_SECTIONS.map(({ key, label }) => (
            <Section key={key}>
              <SectionTitle>{label}</SectionTitle>
              <Prose>{project.caseStudy[key]}</Prose>
            </Section>
          ))}

          {project.articleUrl && (
            <Section>
              <SectionTitle>Engineering Write-Up</SectionTitle>
              <ArticleLink
                href={project.articleUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.articleTitle ?? `Read the ${project.title} article on Dev.to`}
                <ExternalSVG />
              </ArticleLink>
            </Section>
          )}

          <Section>
            <SectionTitle>Stack</SectionTitle>
            <TechRow>
              {project.technologies.map(tech => (
                <TechTag key={tech}>{tech}</TechTag>
              ))}
            </TechRow>
          </Section>

          <Actions>
            <ActionLink $primary href={project.github} target="_blank" rel="noopener noreferrer">
              <GitHubSVG /> Source code
            </ActionLink>
            {project.liveDemo && (
              <ActionLink href={project.liveDemo} target="_blank" rel="noopener noreferrer">
                <ExternalSVG /> Live demo
              </ActionLink>
            )}
            {project.download && !project.liveDemo && (
              <ActionLink href={project.download} target="_blank" rel="noopener noreferrer">
                <DownloadSVG /> Download
              </ActionLink>
            )}
          </Actions>

          <PrevNext aria-label="More case studies">
            <NeighbourLink to={projectPath(previous.slug)}>
              <span>Previous</span>
              <span>{previous.title}</span>
            </NeighbourLink>
            <NeighbourLink $align="right" to={projectPath(next.slug)}>
              <span>Next</span>
              <span>{next.title}</span>
            </NeighbourLink>
          </PrevNext>
        </Container>
      </PageWrapper>
    </>
  );
};

export default ProjectPage;
