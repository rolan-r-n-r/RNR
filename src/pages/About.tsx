import React, { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import styled from 'styled-components';
import { m, Variants } from 'framer-motion';
import { Container, SectionHeading, RegisterRow } from '../components/layout/primitives';
import SEO from '../components/SEO';
import aboutImage400 from '../assets/images/Aboutme-400w.avif';
import aboutImage800 from '../assets/images/Aboutme-800w.avif';
import { OG_IMAGE, SITE_URL } from '../utils/site';
import { ROUTES } from '../utils/routes';
import { projectPath } from '../data/projects';

const ResumeDownload = lazy(() => import('../components/ResumeDownload'));

/* ─── Motion ──────────────────────────────────────────────────────────────── */

const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 12 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

/* ─── Root ────────────────────────────────────────────────────────────────── */

const PageWrapper = styled.div`
  padding-top: calc(var(--nav-height) + var(--spacing-8));
  padding-bottom: 0;

  @media (max-width: 768px) {
    padding-top: calc(var(--nav-height) + var(--spacing-6));
  }
`;

const Section = styled.section`
  padding: var(--section-y) 0;

  @media (max-width: 768px) { padding: var(--section-y-sm) 0; }
`;

/* ══════════════════════════════════════════════════════════════════════════ */
/* HERO: Industrial Editorial Dossier                                         */
/* ══════════════════════════════════════════════════════════════════════════ */

const HeroSection = styled.section`
  padding-bottom: var(--spacing-14);
  border-bottom: 1px solid var(--border-default);

  @media (max-width: 768px) {
    padding-bottom: var(--spacing-10);
  }
`;

const HeroMatrix = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 280px;
  gap: var(--spacing-12);
  align-items: start;

  @media (max-width: 1024px) {
    grid-template-columns: minmax(0, 1fr) 230px;
    gap: var(--spacing-8);
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: var(--spacing-8);
  }
`;

const HeroContent = styled.div`
  display: flex;
  flex-direction: column;
  min-width: 0;
`;

const HeroTag = styled(m.p)`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  font-weight: var(--font-medium);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--accent-text);
  margin-bottom: var(--spacing-4);

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    background: var(--accent-primary);
    flex-shrink: 0;
  }
`;

const HeroTitle = styled(m.h1)`
  font-family: var(--font-display);
  font-size: clamp(2.4rem, 1.4rem + 3.4vw, 4.4rem);
  font-weight: var(--font-semibold);
  font-stretch: 104%;
  color: var(--text-primary);
  letter-spacing: var(--tracking-tighter);
  line-height: 0.98;
  margin-bottom: var(--spacing-6);

  span {
    display: block;
    margin-top: var(--spacing-2);
    font-size: 0.74em;
    font-weight: var(--font-medium);
    font-stretch: 94%;
    color: var(--text-muted);
    letter-spacing: -0.02em;
    line-height: 1.06;
  }
`;

const HeroBio = styled(m.p)`
  font-size: var(--text-lg);
  color: var(--text-secondary);
  line-height: var(--leading-relaxed);
  margin-bottom: var(--spacing-8);
  max-width: 52ch;

  @media (max-width: 640px) {
    font-size: var(--text-base);
  }
`;

const HeroImage = styled(m.figure)`
  margin: 0;

  @media (max-width: 640px) {
    width: 100%;
    max-width: 260px;
  }
`;

const ImageFrame = styled.div`
  position: relative;
  padding: 6px;
  background: var(--surface-bg);
  border: 1px solid var(--border-default);
  border-top: 2px solid var(--text-primary);
  border-radius: var(--radius-xs);
`;

const ImageInner = styled.div`
  overflow: hidden;
  aspect-ratio: 3 / 4;
  background: var(--bg-secondary);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
    display: block;
    transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
  }

  &:hover img { transform: scale(1.025); }

  @media (max-width: 640px) {
    aspect-ratio: 4 / 5;

    img {
      object-position: center 30%;
    }
  }
`;

const ImageMeta = styled.figcaption`
  display: flex;
  justify-content: space-between;
  gap: var(--spacing-2);
  padding: var(--spacing-3) var(--spacing-2) var(--spacing-1);
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  letter-spacing: var(--tracking-wider);
  text-transform: uppercase;
  color: var(--text-muted);

  span:first-child { color: var(--accent-text); }
`;

/* ══════════════════════════════════════════════════════════════════════════ */
/* TIMELINE (Ruled Engineering Chronology)                                    */
/* ══════════════════════════════════════════════════════════════════════════ */

const Timeline = styled.div`
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--border-default);
`;

const TimelineItem = styled(m.div)`
  display: grid;
  grid-template-columns: 72px 170px minmax(0, 1fr);
  gap: var(--spacing-6);
  padding: var(--spacing-7) 0;
  border-bottom: 1px solid var(--border-default);
  align-items: start;

  @media (max-width: 768px) {
    grid-template-columns: 160px minmax(0, 1fr);
    gap: var(--spacing-4);
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: var(--spacing-2);
    padding: var(--spacing-6) 0;
  }
`;

const TimelineIndex = styled.span`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  color: var(--text-muted);
  letter-spacing: var(--tracking-wider);
  padding-top: 4px;

  @media (max-width: 768px) {
    display: none;
  }
`;

const TimelineMeta = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-top: 4px;
`;

const TimelineYear = styled.span`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  color: var(--accent-text);
  letter-spacing: var(--tracking-wide);
`;

const TimelineRole = styled.span`
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  text-transform: uppercase;
  letter-spacing: var(--tracking-wider);
  color: var(--text-muted);
`;

const TimelineContent = styled.div`
  min-width: 0;
`;

const TimelineTitle = styled.h3`
  font-family: var(--font-display);
  font-size: var(--text-2xl);
  font-weight: var(--font-semibold);
  font-stretch: 98%;
  color: var(--text-primary);
  letter-spacing: var(--tracking-tight);
  line-height: var(--leading-tight);
  margin-bottom: var(--spacing-3);
`;

const TimelineDesc = styled.p`
  font-size: var(--text-base);
  color: var(--text-secondary);
  line-height: var(--leading-body);
  max-width: 62ch;
  margin-bottom: var(--spacing-3);
`;

const TimelineTags = styled.p`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--text-muted);
`;

/* ══════════════════════════════════════════════════════════════════════════ */
/* SKILLS MATRIX (Drafted Engineering Index)                                  */
/* ══════════════════════════════════════════════════════════════════════════ */

const SkillsMatrix = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  border: 1px solid var(--border-default);
  background: var(--surface-bg);

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const SkillGroup = styled(m.div)<{ $highlight?: boolean }>`
  padding: var(--spacing-6);
  background: ${({ $highlight }) => ($highlight ? 'var(--bg-blueprint)' : 'var(--surface-bg)')};
  border-bottom: 1px solid var(--border-default);

  &:nth-child(odd) {
    border-right: 1px solid var(--border-default);
  }

  &:last-child:nth-child(odd) {
    grid-column: 1 / -1;
    border-right: none;
  }

  &:last-child,
  &:nth-last-child(2):nth-child(odd) {
    border-bottom: none;
  }

  @media (max-width: 640px) {
    &:nth-child(odd) {
      border-right: none;
    }

    &:nth-last-child(2):nth-child(odd) {
      border-bottom: 1px solid var(--border-default);
    }

    &:last-child {
      border-bottom: none;
    }
  }
`;

const SkillHeader = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--spacing-3);
  margin-bottom: var(--spacing-3);
  padding-bottom: var(--spacing-2);
  border-bottom: 1px solid var(--hairline);
`;

const SkillCategory = styled.h3`
  font-family: var(--font-display);
  font-size: var(--text-xl);
  font-weight: var(--font-semibold);
  font-stretch: 98%;
  color: var(--text-primary);
`;

const SkillCode = styled.span`
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--accent-text);
`;

const SkillList = styled.p`
  font-size: var(--text-sm);
  color: var(--text-secondary);
  line-height: var(--leading-loose);
`;

/* ══════════════════════════════════════════════════════════════════════════ */
/* FOCUS AREAS (Stone Recessed Architectural Band)                            */
/* ══════════════════════════════════════════════════════════════════════════ */

const FocusBand = styled.section`
  padding: var(--spacing-16) 0 var(--spacing-20);
  background: var(--bg-secondary);
  border-top: 1px solid var(--border-default);

  @media (max-width: 768px) {
    padding: var(--spacing-12) 0 var(--spacing-14);
  }
`;

const FocusGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-6);

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const FocusEssay = styled(m.article)`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
  padding: var(--spacing-6);
  background: var(--surface-bg);
  border: 1px solid var(--border-default);
  border-top: 2px solid var(--text-primary);
`;

const FocusHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-3);
`;

const FocusNumber = styled.span`
  font-size: var(--text-2xs);
  font-family: var(--font-mono);
  font-weight: var(--font-semibold);
  color: var(--accent-text);
  letter-spacing: var(--tracking-widest);
`;

const FocusTitle = styled.h3`
  font-family: var(--font-display);
  font-size: var(--text-2xl);
  font-weight: var(--font-semibold);
  font-stretch: 98%;
  color: var(--text-primary);
  letter-spacing: var(--tracking-tight);
  line-height: var(--leading-tight);
`;

const FocusBody = styled.p`
  font-size: var(--text-sm);
  color: var(--text-secondary);
  line-height: var(--leading-body);
  max-width: 58ch;
  flex: 1;
`;

const FocusProjects = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-1) var(--spacing-3);
  padding-top: var(--spacing-3);
  border-top: 1px solid var(--hairline);
`;

const FocusProject = styled(Link)`
  font-size: var(--text-xs);
  font-family: var(--font-mono);
  color: var(--accent-text);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  min-height: 32px;
  transition: color var(--transition-fast);

  &:hover { color: var(--text-primary); text-decoration: underline; }

  &:not(:last-child)::after {
    content: '·';
    margin-left: var(--spacing-3);
    color: var(--text-muted);
    text-decoration: none;
  }

  @media (max-width: 640px) {
    min-height: 44px;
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
    code: '01',
    category: 'Frontend',
    highlight: false,
    skills: ['React', 'TypeScript', 'JavaScript', 'HTML / CSS', 'Tailwind CSS', 'Styled Components', 'Vite', 'Responsive Design'],
  },
  {
    code: '02',
    category: 'Backend & Data',
    highlight: false,
    skills: ['Python', 'FastAPI', 'Flask', 'Node.js / Express', 'REST APIs', 'WebSockets', 'SQLite', 'Authentication'],
  },
  {
    code: '03',
    category: 'Systems & AI',
    highlight: true,
    skills: ['Rust', 'Tauri', 'Flutter', 'AI-Assisted Planning', 'Deterministic Pipelines', 'PCAP Analysis', 'Cross-Platform'],
  },
  {
    code: '04',
    category: 'Cloud, CI/CD & Testing',
    highlight: false,
    skills: ['Git & GitHub', 'GitHub Actions', 'Netlify', 'Vercel', 'Render', 'Vitest', 'Puppeteer', 'Postman'],
  },
  {
    code: '05',
    category: 'Security & Cryptography',
    highlight: true,
    skills: ['AES-256-GCM', 'ECDH Key Exchange', 'PBKDF2', 'Zero-Knowledge Design', 'Steganography', 'Security Headers', 'CSP'],
  },
];

const focusAreas = [
  {
    number: '01',
    title: 'Privacy & Security Tools',
    body: 'Software where privacy is an architecture constraint, not a feature. AES-256-GCM, zero-knowledge relay design, and steganography — built into products people actually use.',
    projects: [
      { name: 'BAR', slug: 'bar-web' },
      { name: 'InvisioVault', slug: 'invisiovault-r' },
      { name: 'LinkNest', slug: 'linknest' },
    ],
  },
  {
    number: '02',
    title: 'Local-First & Portable Software',
    body: 'Cloud dependency should be an architectural choice, not a default. Local storage, portable exports, and zero-account workflows — giving users ownership of their data.',
    projects: [
      { name: 'BAR Desktop', slug: 'bar-desktop' },
      { name: 'LinkNest', slug: 'linknest' },
      { name: 'Contact Manager', slug: 'contact-manager' },
    ],
  },
  {
    number: '03',
    title: 'Full-Stack Web & Cross-Platform Apps',
    body: 'Full-stack web platforms, REST and WebSocket APIs, and cross-platform apps across browser, Windows, and Android — choosing cloud hosting or native packaging per target.',
    projects: [
      { name: 'InvisioVault — Web', slug: 'invisiovault-web' },
      { name: 'YT-Downloader', slug: 'yt-downloader' },
      { name: 'Contact Manager', slug: 'contact-manager' },
    ],
  },
  {
    number: '04',
    title: 'Systems & Applied AI',
    body: 'Rust and Tauri for local-first desktop systems, paired with applied AI where it earns its place: LLM reasoning layered over deterministic engineering pipelines.',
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
  name: 'About Rolan Lobo — Full-Stack, Systems & Security',
  url: `${SITE_URL}${ROUTES.ABOUT}`,
  mainEntity: { '@id': `${SITE_URL}/#person` },
});

/* ─── Component ───────────────────────────────────────────────────────────── */

const About: React.FC = () => (
  <>
    <SEO
      title="About Rolan Lobo — Full-Stack, Systems & Security"
      description="From Tool & Die manufacturing to software engineering: Rolan Lobo's Python, TypeScript, and Rust stack across full-stack web, desktop systems, and security."
      keywords="About Rolan Lobo, Rolan RNR, Full-Stack Software Developer India, Systems Engineer, Security Engineer, Rust Developer, Python Developer, React Developer, Karnataka Developer"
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
          <RegisterRow
            $compactMobile
            variants={fadeUp}
            custom={0}
            initial="hidden"
            animate="visible"
          >
            <span>02 / PROFILE</span>
            <span>BACKGROUND &amp; PRACTICE</span>
            <span>DTDM → SYSTEMS ENGINEERING</span>
          </RegisterRow>

          <HeroMatrix>
            <HeroContent>
              <HeroTag
                variants={fadeUp}
                custom={0.04}
                initial="hidden"
                animate="visible"
              >
                About // Precision to Software
              </HeroTag>

              <HeroTitle
                variants={fadeUp}
                custom={0.08}
                initial="hidden"
                animate="visible"
              >
                Engineered,
                <span>then coded.</span>
              </HeroTitle>

              <HeroBio
                variants={fadeUp}
                custom={0.12}
                initial="hidden"
                animate="visible"
              >
                I crossed from precision manufacturing into software engineering —
                bringing a discipline where edge cases are assumed, not discovered.
                Today I build full-stack web platforms, native desktop systems, and
                security-focused software — running locally when privacy demands it,
                and in the cloud when scale or collaboration makes sense.
              </HeroBio>

              <m.div
                variants={fadeUp}
                custom={0.16}
                initial="hidden"
                animate="visible"
              >
                <Suspense fallback={null}>
                  <ResumeDownload variant="primary" size="lg" tooltipPosition="top" />
                </Suspense>
              </m.div>
            </HeroContent>

            <HeroImage
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              <ImageFrame>
                <ImageInner>
                  <img
                    src={aboutImage400}
                    srcSet={`${aboutImage400} 400w, ${aboutImage800} 800w`}
                    sizes="(max-width: 640px) 240px, (max-width: 1024px) 230px, 280px"
                    alt="Rolan Lobo — Software Developer"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    width={1463}
                    height={1952}
                  />
                </ImageInner>
                <ImageMeta>
                  <span>SPEC // 02</span>
                  <span>DTDM → SYSTEMS</span>
                </ImageMeta>
              </ImageFrame>
            </HeroImage>
          </HeroMatrix>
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
                custom={i * 0.05}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
              >
                <TimelineIndex>{String(i + 1).padStart(2, '0')}</TimelineIndex>

                <TimelineMeta>
                  <TimelineYear>{item.year}</TimelineYear>
                  <TimelineRole>{item.role}</TimelineRole>
                </TimelineMeta>

                <TimelineContent>
                  <TimelineTitle>{item.title}</TimelineTitle>
                  <TimelineDesc>{item.description}</TimelineDesc>
                  <TimelineTags>{item.tags.join(' · ')}</TimelineTags>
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

          <SkillsMatrix>
            {skillsData.map((group, i) => (
              <SkillGroup
                key={group.category}
                $highlight={group.highlight}
                custom={i * 0.05}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
              >
                <SkillHeader>
                  <SkillCategory>{group.category}</SkillCategory>
                  <SkillCode>{group.code}</SkillCode>
                </SkillHeader>
                <SkillList>{group.skills.join(' · ')}</SkillList>
              </SkillGroup>
            ))}
          </SkillsMatrix>
        </Section>

      </Container>

      {/* ══ FOCUS AREAS (Stone Recessed Band) ═════════════════════════════ */}
      <FocusBand>
        <Container>
          <SectionHeading
            label="Direction"
            title="What I Focus On"
            aside={`${focusAreas.length} areas`}
          />

          <FocusGrid>
            {focusAreas.map((area, i) => (
              <FocusEssay
                key={area.number}
                custom={i * 0.05}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
              >
                <FocusHeader>
                  <FocusNumber>FOCUS // {area.number}</FocusNumber>
                </FocusHeader>
                <FocusTitle>{area.title}</FocusTitle>
                <FocusBody>{area.body}</FocusBody>
                <FocusProjects>
                  {area.projects.map(p => (
                    <FocusProject key={p.name} to={projectPath(p.slug)}>
                      {p.name}
                    </FocusProject>
                  ))}
                </FocusProjects>
              </FocusEssay>
            ))}
          </FocusGrid>
        </Container>
      </FocusBand>
    </PageWrapper>
  </>
);

export default About;
