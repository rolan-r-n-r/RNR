import React, { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import styled from 'styled-components';
import { m, Variants } from 'framer-motion';
import { Container, SectionHeading } from '../components/layout/primitives';
import { glassSurface, glassSurfaceHover, chipSurface } from '../styles/surfaces';
import SEO from '../components/SEO';
import aboutImage400 from '../assets/images/Aboutme-400w.avif';
import aboutImage800 from '../assets/images/Aboutme-800w.avif';
import { OG_IMAGE, SITE_URL } from '../utils/site';
import { ROUTES } from '../utils/routes';
import { projectPath } from '../data/projects';

const ResumeDownload = lazy(() => import('../components/ResumeDownload'));

/* ─── Motion ──────────────────────────────────────────────────────────────── */

const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 18 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.52, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

/* ─── Root ────────────────────────────────────────────────────────────────── */

const PageWrapper = styled.div`
  padding-top: 128px;
  padding-bottom: var(--spacing-24);

  @media (max-width: 768px) {
    padding-top: 80px;
    padding-bottom: var(--spacing-16);
  }
`;

/* ─── Shared section divider ──────────────────────────────────────────────── */

const Section = styled.section`
  padding: var(--section-y) 0;
  border-bottom: 1px solid var(--divider);

  &:last-of-type { border-bottom: none; padding-bottom: 0; }

  @media (max-width: 768px) { padding: var(--section-y-sm) 0; }
`;

/* Section headers now use the shared <SectionHeading> primitive (real <h2>). */

/* ══════════════════════════════════════════════════════════════════════════ */
/* HERO                                                                       */
/* ══════════════════════════════════════════════════════════════════════════ */

const HeroSection = styled.section`
  padding: var(--section-y) 0;
  border-bottom: 1px solid var(--divider);

  @media (max-width: 768px) {
    padding: var(--section-y-sm) 0;
  }
`;

const HeroGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 280px;
  gap: var(--spacing-14);
  align-items: start;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr 220px;
    gap: var(--spacing-10);
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: var(--spacing-6);
    /* Centre the image above the text cleanly */
    justify-items: center;
  }
`;

const HeroContent = styled.div`
  display: flex;
  flex-direction: column;

  @media (max-width: 640px) {
    /* When grid becomes single-column and justify-items:center is active,
     * force text column to fill the full width so text stays left-aligned */
    width: 100%;
    align-self: stretch;
    justify-self: stretch;
  }
`;

const HeroLabel = styled(m.p)`
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  font-weight: var(--font-medium);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--dark-400);
  margin-bottom: var(--spacing-4);
`;

const HeroTitle = styled(m.h1)`
  font-size: clamp(2rem, 4.5vw, 3.2rem);
  font-weight: var(--font-extrabold);
  color: var(--dark-50);
  letter-spacing: var(--tracking-tighter);
  line-height: var(--leading-none);
  margin-bottom: var(--spacing-6);
`;

const HeroBio = styled(m.p)`
  font-size: var(--text-base);
  color: var(--dark-400);
  line-height: var(--leading-loose);
  margin-bottom: var(--spacing-8);
  max-width: 460px;
`;

const HeroImage = styled(m.div)`
  @media (max-width: 640px) {
    order: -1;
    /* Full width of the stacked column, constrained with max-width so it
     * doesn't stretch wall-to-wall. Centred via the parent flex column. */
    width: 100%;
    max-width: 240px;
    align-self: center;
  }

  @media (max-width: 400px) {
    max-width: 200px;
  }
`;

const ImageFrame = styled.div`
  position: relative;
  border-radius: var(--radius-2xl);
  overflow: hidden;
  aspect-ratio: 3 / 4;
  border: 1px solid var(--hairline-strong);
  background: var(--dark-900);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
    display: block;
    filter: brightness(0.85) saturate(0.9);
    transition: filter 0.45s ease;
  }

  &:hover img { filter: brightness(0.95) saturate(1); }

  &::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(to bottom, transparent 50%, rgba(9, 9, 11, 0.45) 100%);
    pointer-events: none;
  }

  @media (max-width: 640px) {
    border-radius: var(--radius-xl);
    /* 4:5 portrait — taller than a square so the full subject fits without
     * harsh cropping. object-position shifts down so the person is centred
     * rather than anchored to the top (stairs) of the photo. */
    aspect-ratio: 4 / 5;

    img {
      object-position: center 30%;
    }
  }
`;

/* ══════════════════════════════════════════════════════════════════════════ */
/* TIMELINE                                                                   */
/* ══════════════════════════════════════════════════════════════════════════ */

const Timeline = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;

  /* Continuous vertical line — sits at the right edge of the year column */
  &::before {
    content: '';
    position: absolute;
    left: 148px;
    top: 0;
    bottom: 0;
    width: 1px;
    background: var(--hairline);

    @media (max-width: 560px) { display: none; }
  }
`;

const TimelineItem = styled(m.div)`
  display: grid;
  grid-template-columns: 148px 1fr;
  gap: var(--spacing-8);
  padding: var(--spacing-8) 0;
  position: relative;

  & + & { border-top: 1px solid var(--hairline-faint); }

  /* Dot — centred on the vertical line (148px - 4.5px = ~144px left) */
  &::after {
    content: '';
    position: absolute;
    left: 144px;
    top: calc(var(--spacing-8) + 10px);
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: var(--dark-900);
    border: 2px solid var(--hairline-bright);
    transition: border-color 0.2s ease;

    @media (max-width: 560px) { display: none; }
  }

  &:hover::after { border-color: var(--accent-primary); }

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
    gap: var(--spacing-3);
    padding: var(--spacing-6) 0;
  }
`;

const TimelineYear = styled.div`
  text-align: right;
  padding-top: 4px;
  /* Right padding creates the visual gap between the pill and the dot */
  padding-right: var(--spacing-8);

  @media (max-width: 560px) {
    text-align: left;
    padding-right: 0;
  }
`;

const YearPill = styled.span`
  display: inline-block;
  font-size: var(--text-2xs);
  font-family: var(--font-mono);
  color: var(--accent-text);
  background: var(--accent-subtle);
  border: 1px solid var(--accent-border);
  padding: 3px 9px;
  border-radius: var(--radius-md);
  letter-spacing: var(--tracking-wide);
  white-space: nowrap;
`;

const TimelineContent = styled.div`
  padding-left: var(--spacing-6);

  @media (max-width: 560px) { padding-left: 0; }
`;

const TimelineTitle = styled.h3`
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  color: var(--dark-100);
  letter-spacing: var(--tracking-tight);
  line-height: var(--leading-tight);
  margin-bottom: 3px;
`;

const TimelineRole = styled.p`
  font-size: var(--text-sm);
  color: var(--dark-500);
  font-weight: var(--font-medium);
  margin-bottom: var(--spacing-4);
`;

const TimelineDesc = styled.p`
  font-size: var(--text-sm);
  color: var(--dark-400);
  line-height: var(--leading-body);
  max-width: 65ch;
  margin-bottom: var(--spacing-4);
`;

const TimelineTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-2);
`;

const TimelineTag = styled.span`
  ${chipSurface}
  font-size: var(--text-2xs);
  font-family: var(--font-mono);
  color: var(--dark-400);
  padding: 2px 9px;
  border-radius: var(--radius-sm);
`;

/* ══════════════════════════════════════════════════════════════════════════ */
/* SKILLS                                                                     */
/* ══════════════════════════════════════════════════════════════════════════ */

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--spacing-5);

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: var(--spacing-3);
  }
`;

const SkillCard = styled(m.div)`
  ${glassSurface}
  ${glassSurfaceHover}
  padding: var(--spacing-8);

  @media (min-width: 641px) {
    &:last-child:nth-child(odd) {
      grid-column: 1 / -1;
    }
  }

  @media (max-width: 768px) { padding: var(--spacing-6); }
`;

const SkillCardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  margin-bottom: var(--spacing-6);
  padding-bottom: var(--spacing-4);
  border-bottom: 1px solid var(--hairline);
`;

const SkillDot = styled.span`
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent-primary);
  opacity: 0.7;
  flex-shrink: 0;
`;

const SkillCategory = styled.h3`
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  letter-spacing: var(--tracking-wide);
  text-transform: uppercase;
  color: var(--dark-200);
`;

const SkillChips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const SkillChip = styled.span`
  ${chipSurface}
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--dark-300);
  padding: 5px 12px;
  border-radius: var(--radius-md);
  transition: color 0.18s ease, border-color 0.18s ease, background 0.18s ease;
  cursor: default;
  line-height: var(--leading-snug);
  white-space: nowrap;

  &:hover {
    color: var(--accent-text);
    border-color: var(--accent-border);
    background: var(--accent-subtle);
  }
`;

/* ══════════════════════════════════════════════════════════════════════════ */
/* FOCUS AREAS                                                                */
/* ══════════════════════════════════════════════════════════════════════════ */

const FocusGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--spacing-4);

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: var(--spacing-3);
  }
`;

const FocusCard = styled(m.div)`
  ${glassSurface}
  ${glassSurfaceHover}
  padding: var(--spacing-8);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
  position: relative;
  overflow: hidden;

  @media (min-width: 641px) {
    &:last-child:nth-child(odd) {
      grid-column: 1 / -1;
    }
  }

  /* Left accent line slides up on hover */
  &::before {
    content: '';
    position: absolute;
    left: 0; bottom: 0;
    width: 2px;
    height: 0%;
    background: var(--accent-primary);
    opacity: 0.5;
    transition: height 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    border-radius: 0 2px 0 0;
  }

  &:hover::before { height: 100%; }

  @media (max-width: 768px) { padding: var(--spacing-6); }
`;

const FocusNumber = styled.span`
  font-size: var(--text-2xs);
  font-family: var(--font-mono);
  color: var(--dark-500);
  letter-spacing: var(--tracking-wide);
`;

const FocusTitle = styled.h3`
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  color: var(--dark-100);
  letter-spacing: var(--tracking-tight);
  line-height: var(--leading-tight);
`;

const FocusBody = styled.p`
  font-size: var(--text-sm);
  color: var(--dark-400);
  line-height: var(--leading-body);
  max-width: 65ch;
  flex: 1;
`;

const FocusDivider = styled.div`
  height: 1px;
  background: var(--hairline);
  margin-top: var(--spacing-2);
`;

const FocusProjects = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-3);
  padding-top: var(--spacing-1);
`;

const FocusProject = styled(Link)`
  font-size: var(--text-xs);
  font-family: var(--font-mono);
  color: var(--dark-500);
  letter-spacing: var(--tracking-normal);
  text-decoration: none;
  transition: color var(--transition-fast);

  &:hover { color: var(--accent-text); }

  /* Dot separator — added via CSS so we don't clutter JSX */
  &:not(:last-child)::after {
    content: '·';
    margin-left: var(--spacing-3);
    color: var(--dark-600);
  }
`;

/* ─── Data ────────────────────────────────────────────────────────────────── */

const timelineData = [
  {
    year: '2019',
    title: 'The Spark',
    role: 'Self-Taught',
    description:
      'Started self-learning programming — Python, web basics, first lines of code. The beginning of understanding what software can actually do, and why the details matter.',
    tags: ['Python', 'Web Basics', 'Self-Learning'],
  },
  {
    year: '2019 – 2022',
    title: 'Diploma in DTDM',
    role: 'Student',
    description:
      'Graduated with a Diploma in Tool & Die Making. Engineering precision at micron tolerances built a mindset that transferred directly into software: design for edge cases first, test every assumption, measure before you cut.',
    tags: ['Engineering', 'Precision', 'Problem Solving'],
  },
  {
    year: '2022 – 2023',
    title: 'Industry Experience',
    role: 'Tool & Die Designer',
    description:
      'Worked in precision manufacturing where errors are physically costly. This discipline carries into every codebase: validate inputs, handle failures gracefully, never ship what you haven\'t stress-tested under real conditions.',
    tags: ['CAD/CAM', 'Manufacturing', 'Quality Control'],
  },
  {
    year: '2024 – Present',
    title: 'Computer Science Degree',
    role: 'Student & Freelancer',
    description:
      'Pursuing CS while actively shipping real products for clients. Deepening foundations in algorithms, system design, and AI/ML — applied to actual problems, not just coursework exercises.',
    tags: ['Algorithms', 'System Design', 'AI/ML', 'Freelancing'],
  },
];

const skillsData = [
  {
    category: 'Frontend',
    skills: ['React', 'TypeScript', 'JavaScript', 'HTML / CSS', 'Tailwind CSS', 'Styled Components', 'Framer Motion', 'Responsive Design'],
  },
  {
    category: 'Backend',
    skills: ['Python', 'Flask', 'FastAPI', 'Node.js', 'REST APIs', 'Database Design', 'Authentication'],
  },
  {
    category: 'Systems & AI',
    skills: ['Rust', 'Tauri', 'SQLite', 'PCAP Analysis', 'AI-Assisted Planning', 'Deterministic Pipelines'],
  },
  {
    category: 'Tools & Workflow',
    skills: ['Git & GitHub', 'VS Code', 'Postman', 'npm / pip', 'Chrome DevTools', 'Figma'],
  },
  {
    category: 'Security & Systems',
    skills: ['AES-256', 'ECDH Key Exchange', 'Zero-Knowledge Design', 'Steganography', 'File System APIs', 'Cross-Platform'],
  },
];

const focusAreas = [
  {
    number: '01',
    title: 'Privacy & Security Tools',
    body: 'Software where privacy is an architecture constraint, not a feature. AES-256, zero-knowledge design, steganography — built into products people actually use.',
    projects: [
      { name: 'BAR', slug: 'bar-web' },
      { name: 'InvisioVault', slug: 'invisiovault-r' },
      { name: 'LinkNest', slug: 'linknest' },
    ],
  },
  {
    number: '02',
    title: 'Offline-First Software',
    body: 'Cloud dependency is a choice. Local-first architecture with optional sync — full user control, no account required to use the app.',
    projects: [
      { name: 'BAR Desktop', slug: 'bar-desktop' },
      { name: 'LinkNest', slug: 'linknest' },
      { name: 'Contact Manager', slug: 'contact-manager' },
    ],
  },
  {
    number: '03',
    title: 'Cross-Platform Apps',
    body: 'One problem, the right platform. Web, Windows, Android, iOS — choosing the best tool per target rather than forcing a single stack everywhere.',
    projects: [
      { name: 'YT-Downloader', slug: 'yt-downloader' },
      { name: 'Contact Manager', slug: 'contact-manager' },
      { name: 'Sortify', slug: 'sortify' },
    ],
  },
  {
    number: '04',
    title: 'Systems & Applied AI',
    body: 'Rust and Tauri for local-first systems work, paired with AI where it earns its place: reasoning over deterministic results, never replacing them.',
    projects: [
      { name: 'NetPlus', slug: 'netplus' },
      { name: 'BuildWise AI', slug: 'buildwise-ai' },
      { name: 'YT Downloader — Desktop', slug: 'yt-downloader-desktop' },
    ],
  },
];

const totalSkills = skillsData.reduce((n, g) => n + g.skills.length, 0);

const PROFILE_PAGE_LD = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  name: 'About Rolan Lobo — Systems, Web & Security Engineer',
  url: `${SITE_URL}${ROUTES.ABOUT}`,
  mainEntity: { '@id': `${SITE_URL}/#person` },
});

/* ─── Component ───────────────────────────────────────────────────────────── */

const About: React.FC = () => (
  <>
    <SEO
      title="About Rolan Lobo — Systems, Web & Security Engineer"
      description="From Tool & Die engineering to software development: Rolan Lobo's background, Rust/Python/React stack, and focus on offline-first privacy tools."
      keywords="About Rolan Lobo, Rolan RNR, Software Developer India, Privacy Tools Developer, Security Software Engineer, Rust Developer, Freelance Developer India, Karnataka Developer"
      image={OG_IMAGE}
      url={`${SITE_URL}${ROUTES.ABOUT}`}
      type="profile"
    />

    <Helmet>
      <script type="application/ld+json">{PROFILE_PAGE_LD}</script>
    </Helmet>

    <PageWrapper>
      <Container>

        {/* ══ HERO ══════════════════════════════════════════════════════════ */}
        <HeroSection>
          <HeroGrid>

            <HeroContent>
              <HeroLabel
                variants={fadeUp}
                custom={0}
                initial="hidden"
                animate="visible"
              >
                About
              </HeroLabel>

              <HeroTitle
                variants={fadeUp}
                custom={0.08}
                initial="hidden"
                animate="visible"
              >
                Engineered,<br />then coded.
              </HeroTitle>

              <HeroBio
                variants={fadeUp}
                custom={0.16}
                initial="hidden"
                animate="visible"
              >
                I crossed from precision manufacturing into software engineering —
                bringing a discipline where edge cases are assumed, not discovered.
                Today I build privacy-first tools, encryption software, and
                cross-platform apps that work without a cloud.
              </HeroBio>

              <m.div
                variants={fadeUp}
                custom={0.24}
                initial="hidden"
                animate="visible"
              >
                <Suspense fallback={null}>
                  <ResumeDownload variant="primary" size="lg" tooltipPosition="top" />
                </Suspense>
              </m.div>
            </HeroContent>

            <HeroImage
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            >
              <ImageFrame>
                <img
                  src={aboutImage400}
                  srcSet={`${aboutImage400} 400w, ${aboutImage800} 800w`}
                  sizes="(max-width: 640px) 240px, (max-width: 1024px) 220px, 280px"
                  alt="Rolan Lobo — Software Developer"
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  width={1463}
                  height={1952}
                />
              </ImageFrame>
            </HeroImage>

          </HeroGrid>
        </HeroSection>

        {/* ══ TIMELINE ══════════════════════════════════════════════════════ */}
        <Section>
          <SectionHeading
            label="Timeline"
            title="The Road Here"
            aside={`${timelineData.length} milestones`}
          />

          <Timeline>
            {timelineData.map((item, i) => (
              <TimelineItem
                key={i}
                custom={i * 0.07}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
              >
                <TimelineYear>
                  <YearPill>{item.year}</YearPill>
                </TimelineYear>

                <TimelineContent>
                  <TimelineTitle>{item.title}</TimelineTitle>
                  <TimelineRole>{item.role}</TimelineRole>
                  <TimelineDesc>{item.description}</TimelineDesc>
                  <TimelineTags>
                    {item.tags.map(t => <TimelineTag key={t}>{t}</TimelineTag>)}
                  </TimelineTags>
                </TimelineContent>
              </TimelineItem>
            ))}
          </Timeline>
        </Section>

        {/* ══ SKILLS ════════════════════════════════════════════════════════ */}
        <Section>
          <SectionHeading
            label="Capabilities"
            title="Skills & Stack"
            aside={`${totalSkills} tools`}
          />

          <SkillsGrid>
            {skillsData.map((group, i) => (
              <SkillCard
                key={group.category}
                custom={i * 0.07}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
              >
                <SkillCardHeader>
                  <SkillDot aria-hidden="true" />
                  <SkillCategory>{group.category}</SkillCategory>
                </SkillCardHeader>
                <SkillChips>
                  {group.skills.map(s => <SkillChip key={s}>{s}</SkillChip>)}
                </SkillChips>
              </SkillCard>
            ))}
          </SkillsGrid>
        </Section>

        {/* ══ FOCUS AREAS ═══════════════════════════════════════════════════ */}
        <Section>
          <SectionHeading
            label="Direction"
            title="What I Focus On"
            aside={`${focusAreas.length} areas`}
          />

          <FocusGrid>
            {focusAreas.map((area, i) => (
              <FocusCard
                key={area.number}
                custom={i * 0.07}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
              >
                <FocusNumber>{area.number}</FocusNumber>
                <FocusTitle>{area.title}</FocusTitle>
                <FocusBody>{area.body}</FocusBody>
                <FocusDivider aria-hidden="true" />
                <FocusProjects>
                  {area.projects.map(p => (
                    <FocusProject key={p.name} to={projectPath(p.slug)}>
                      {p.name}
                    </FocusProject>
                  ))}
                </FocusProjects>
              </FocusCard>
            ))}
          </FocusGrid>
        </Section>

      </Container>
    </PageWrapper>
  </>
);

export default About;
