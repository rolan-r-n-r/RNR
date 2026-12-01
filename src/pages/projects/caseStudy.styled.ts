import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { glassSurface, glassSurfaceHover, chipSurface } from '../../styles/surfaces';

export const CaseStudyWrapper = styled.div`
  padding-top: 108px;
  padding-bottom: var(--spacing-20);

  @media (max-width: 768px) {
    padding-top: 84px;
    padding-bottom: var(--spacing-14);
  }
`;

export const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--dark-400);
  min-height: 40px;
  padding: var(--spacing-1) var(--spacing-2);
  margin: 0 0 var(--spacing-4) calc(var(--spacing-2) * -1);
  border-radius: var(--radius-md);
  text-decoration: none;
  transition: color var(--transition-fast), background var(--transition-fast);

  &:hover {
    color: var(--accent-text);
    background: var(--hairline-faint);
  }

  @media (max-width: 640px) {
    min-height: 44px;
    margin-bottom: var(--spacing-3);
  }
`;

/* ─── Hero & Preview ──────────────────────────────────────────────────────── */

export const HeroSection = styled.header`
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(300px, 0.9fr);
  gap: var(--spacing-10);
  align-items: center;
  padding: var(--spacing-2) 0 var(--spacing-10);
  border-bottom: 1px solid var(--hairline);

  @media (max-width: 1024px) {
    grid-template-columns: minmax(0, 1.15fr) minmax(260px, 0.85fr);
    gap: var(--spacing-8);
  }

  @media (max-width: 768px) {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--spacing-7);
    padding-bottom: var(--spacing-8);
  }
`;

export const HeroContent = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

export const CategoryBadge = styled.span`
  ${chipSurface}
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
  padding: 5px 12px;
  border-radius: 99px;
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  font-weight: var(--font-medium);
  letter-spacing: var(--tracking-wide);
  text-transform: uppercase;
  color: var(--accent-text);
  margin-bottom: var(--spacing-4);
`;

export const HeroTitle = styled.h1`
  font-size: clamp(2rem, 1.35rem + 2.5vw, 3.35rem);
  font-weight: var(--font-extrabold);
  color: var(--dark-50);
  letter-spacing: var(--tracking-tighter);
  line-height: 1.08;
  margin-bottom: var(--spacing-4);
  overflow-wrap: break-word;
`;

export const HeroDescription = styled.p`
  font-size: clamp(1rem, 0.95rem + 0.3vw, 1.125rem);
  line-height: 1.65;
  color: var(--dark-300);
  max-width: 58ch;
  margin-bottom: var(--spacing-6);
`;

export const HeroActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-3);
  width: 100%;
`;

export const ActionLink = styled.a<{ $primary?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-2);
  min-height: 44px;
  padding: 10px 20px;
  border-radius: var(--radius-md);
  font-size: var(--text-sm);
  font-weight: var(--font-semibold);
  text-decoration: none;
  transition: background var(--transition-fast), border-color var(--transition-fast), color var(--transition-fast);

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
  }

  ${props => (props.$primary
    ? `background: var(--accent-fill);
       color: #ffffff;
       border: 1px solid transparent;
       &:hover { background: var(--accent-fill-hover); color: #ffffff; }`
    : `background: var(--control-bg);
       color: var(--dark-200);
       border: 1px solid var(--border-strong);
       &:hover { border-color: var(--hairline-bright); color: var(--dark-50); background: var(--control-bg-hover); }`)}

  @media (max-width: 640px) {
    flex: 1 1 auto;
  }
`;

export const MetaStrip = styled.dl`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--spacing-4) var(--spacing-6);
  width: 100%;
  margin-top: var(--spacing-7);
  padding-top: var(--spacing-5);
  border-top: 1px solid var(--hairline);

  @media (max-width: 640px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--spacing-4);
    margin-top: var(--spacing-6);
  }
`;

export const MetaItem = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;

  @media (max-width: 640px) {
    &:last-child:nth-child(odd) {
      grid-column: 1 / -1;
    }
  }
`;

export const MetaTerm = styled.dt`
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  font-weight: var(--font-medium);
  letter-spacing: var(--tracking-wider);
  text-transform: uppercase;
  color: var(--dark-500);
`;

export const MetaValue = styled.dd`
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--dark-100);
  line-height: 1.4;
  overflow-wrap: break-word;
`;

export const PreviewStage = styled.figure<{ $lightPlate?: boolean }>`
  ${glassSurface}
  margin: 0;
  width: 100%;
  aspect-ratio: 4 / 3;
  padding: var(--spacing-5);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: clip;
  background:
    radial-gradient(circle at 50% 42%, rgba(255, 255, 255, 0.04), transparent 72%),
    var(--surface-bg);

  @media (max-width: 768px) {
    max-width: 560px;
    margin: 0 auto;
    padding: var(--spacing-4);
  }

  @media (max-width: 640px) {
    padding: var(--spacing-3);
  }
`;

export const PreviewFrame = styled.div<{ $ratio: 'square' | 'landscape' | 'banner'; $lightPlate?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: clip;
  border-radius: var(--radius-lg);
  border: 1px solid var(--hairline-strong);
  box-shadow: var(--shadow-md);
  background: ${props => (props.$lightPlate ? '#ffffff' : 'var(--dark-950)')};

  ${props => {
    if (props.$ratio === 'square') {
      return `
        height: 100%;
        width: auto;
        max-width: 100%;
        aspect-ratio: 1 / 1;
      `;
    }
    if (props.$ratio === 'banner') {
      return `
        width: 100%;
        height: 100%;
        padding: var(--spacing-6);
      `;
    }
    return `
      width: 100%;
      max-height: 100%;
      aspect-ratio: 3 / 2;
    `;
  }}

  img {
    width: 100%;
    height: 100%;
    object-fit: ${props => (props.$ratio === 'banner' ? 'contain' : 'cover')};
    object-position: center;
    display: block;
  }
`;

export const SpecStage = styled.aside`
  ${glassSurface}
  width: 100%;
  padding: var(--spacing-6);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
  background:
    radial-gradient(circle at 80% 15%, rgba(59, 130, 246, 0.07), transparent 60%),
    var(--surface-bg);

  @media (max-width: 768px) {
    padding: var(--spacing-5);
  }
`;

export const SpecHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-3);
  padding-bottom: var(--spacing-3);
  border-bottom: 1px solid var(--hairline);
`;

export const SpecTitle = styled.span`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  letter-spacing: var(--tracking-wider);
  text-transform: uppercase;
  color: var(--dark-300);
`;

export const SpecTag = styled.span`
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  color: var(--accent-text);
  background: var(--accent-subtle);
  border: 1px solid var(--accent-border);
  padding: 2px 8px;
  border-radius: var(--radius-sm);
`;

export const SpecList = styled.dl`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
  margin: 0;
`;

export const SpecRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: var(--spacing-4);
  padding-bottom: var(--spacing-3);
  border-bottom: 1px solid var(--hairline-faint);

  &:last-child {
    padding-bottom: 0;
    border-bottom: none;
  }

  dt {
    font-size: var(--text-xs);
    color: var(--dark-400);
    flex-shrink: 0;
  }

  dd {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    font-weight: var(--font-medium);
    color: var(--dark-100);
    text-align: right;
  }
`;

/* ─── Sections ────────────────────────────────────────────────────────────── */

export const SectionBand = styled.section`
  padding: var(--spacing-10) 0;
  border-bottom: 1px solid var(--hairline);

  &:last-of-type {
    border-bottom: none;
  }

  @media (max-width: 768px) {
    padding: var(--spacing-8) 0;
  }
`;

export const SectionHeading = styled.h2`
  font-size: clamp(1.25rem, 1.1rem + 0.6vw, 1.5rem);
  font-weight: var(--font-bold);
  color: var(--dark-50);
  letter-spacing: var(--tracking-tight);
  line-height: 1.2;
  margin-bottom: var(--spacing-5);
`;

export const SectionSubheading = styled.h3`
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  color: var(--dark-100);
  letter-spacing: var(--tracking-tight);
  line-height: 1.3;
`;

/* ─── Overview ────────────────────────────────────────────────────────────── */

export const OverviewGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.9fr);
  gap: var(--spacing-10);
  align-items: start;

  @media (max-width: 768px) {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--spacing-7);
  }
`;

export const NarrativeStack = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
  min-width: 0;

  p {
    font-size: var(--text-base);
    line-height: 1.75;
    color: var(--dark-300);
    max-width: 62ch;
  }
`;

export const SnapshotList = styled.dl`
  ${glassSurface}
  padding: var(--spacing-6);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
  margin: 0;
  min-width: 0;

  @media (max-width: 640px) {
    padding: var(--spacing-5);
  }
`;

export const SnapshotRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding-bottom: var(--spacing-4);
  border-bottom: 1px solid var(--hairline);

  &:last-child {
    padding-bottom: 0;
    border-bottom: none;
  }

  dt {
    font-family: var(--font-mono);
    font-size: var(--text-2xs);
    font-weight: var(--font-medium);
    letter-spacing: var(--tracking-wider);
    text-transform: uppercase;
    color: var(--dark-400);
  }

  dd {
    font-size: var(--text-sm);
    line-height: 1.6;
    color: var(--dark-200);
  }
`;

/* ─── Problem & Solution ──────────────────────────────────────────────────── */

export const ProblemSolutionGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-6);

  @media (max-width: 768px) {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--spacing-4);
  }
`;

export const ContrastPanel = styled.article<{ $accent?: boolean }>`
  ${glassSurface}
  padding: var(--spacing-7);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
  min-width: 0;

  ${props => props.$accent && `
    border-color: var(--accent-border);
    background:
      radial-gradient(circle at 0% 0%, rgba(59, 130, 246, 0.06), transparent 60%),
      var(--surface-bg);
  `}

  @media (max-width: 640px) {
    padding: var(--spacing-5);
  }
`;

export const PanelHeader = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
`;

export const StatusMarker = styled.span<{ $accent?: boolean }>`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
  background: ${props => (props.$accent ? 'var(--accent-primary)' : 'var(--dark-500)')};
`;

export const PanelTitle = styled.h2`
  font-size: var(--text-lg);
  font-weight: var(--font-bold);
  color: var(--dark-50);
  letter-spacing: var(--tracking-tight);
`;

export const PanelBody = styled.p`
  font-size: var(--text-base);
  line-height: 1.75;
  color: var(--dark-300);
  max-width: 58ch;
`;

/* ─── Key Highlights ──────────────────────────────────────────────────────── */

export const HighlightsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-4);

  @media (max-width: 640px) {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--spacing-3);
  }
`;

export const HighlightCard = styled.article`
  ${glassSurface}
  padding: var(--spacing-6);
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-4);
  min-width: 0;

  @media (max-width: 640px) {
    padding: var(--spacing-5);
    gap: var(--spacing-3);
  }
`;

export const HighlightIconBox = styled.span`
  width: 38px;
  height: 38px;
  border-radius: var(--radius-md);
  background: var(--accent-subtle);
  border: 1px solid var(--accent-border);
  color: var(--accent-text);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-top: 2px;
`;

export const HighlightBody = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-1);

  p {
    font-size: var(--text-sm);
    line-height: 1.65;
    color: var(--dark-400);
  }
`;

/* ─── Outcome / Results ───────────────────────────────────────────────────── */

export const OutcomeSurface = styled.div`
  ${glassSurface}
  padding: var(--spacing-8);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-6);
  border-color: var(--hairline-strong);
  background:
    radial-gradient(circle at 100% 0%, rgba(59, 130, 246, 0.05), transparent 55%),
    var(--surface-bg);

  @media (max-width: 640px) {
    padding: var(--spacing-5);
    gap: var(--spacing-5);
  }
`;

export const OutcomeMetricsGrid = styled.div<{ $columns?: number }>`
  display: grid;
  grid-template-columns: repeat(${props => Math.min(props.$columns ?? 4, 4)}, minmax(0, 1fr));
  gap: var(--spacing-4) var(--spacing-6);
  padding-bottom: var(--spacing-6);
  border-bottom: 1px solid var(--hairline);

  @media (max-width: 768px) {
    grid-template-columns: repeat(${props => (props.$columns === 3 ? 3 : 2)}, minmax(0, 1fr));
    gap: var(--spacing-4);
    padding-bottom: var(--spacing-5);
  }

  @media (max-width: 640px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--spacing-4);

    > div:last-child:nth-child(odd) {
      grid-column: 1 / -1;
    }
  }
`;

export const OutcomeMetric = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const OutcomeValue = styled.span`
  font-size: clamp(1.15rem, 1rem + 0.65vw, 1.5rem);
  font-weight: var(--font-bold);
  color: var(--dark-50);
  letter-spacing: var(--tracking-tight);
  line-height: 1.2;
`;

export const OutcomeLabel = styled.span`
  font-size: var(--text-xs);
  color: var(--dark-400);
  line-height: 1.4;
`;

export const OutcomeSummary = styled.p`
  font-size: var(--text-base);
  line-height: 1.75;
  color: var(--dark-200);
  max-width: 70ch;
`;

/* ─── Closing Band: Learnings + Stack & Resources ─────────────────────────── */

export const ClosingGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: var(--spacing-10);
  align-items: start;

  @media (max-width: 768px) {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--spacing-8);
  }
`;

export const LearningsBlock = styled.div`
  min-width: 0;
`;

export const LearningsTitle = styled.h2`
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  color: var(--dark-200);
  letter-spacing: var(--tracking-tight);
  margin-bottom: var(--spacing-4);
`;

export const LearningsList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);

  li {
    position: relative;
    padding-left: var(--spacing-5);
    font-size: var(--text-sm);
    line-height: 1.7;
    color: var(--dark-400);
    max-width: 60ch;

    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0.68em;
      width: 6px;
      height: 1px;
      background: var(--dark-500);
    }
  }
`;

export const StackAndLinks = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-8);
`;

export const GroupTitle = styled.h2`
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  color: var(--dark-100);
  letter-spacing: var(--tracking-tight);
  margin-bottom: var(--spacing-4);
`;

export const TechBadgeList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  flex-wrap: balance;
  gap: var(--spacing-2);
  list-style: none;
  padding: 0;
  margin: 0;
`;

export const TechBadge = styled.li`
  ${chipSurface}
  display: inline-flex;
  align-items: center;
  min-height: 32px;
  padding: 5px 12px;
  border-radius: var(--radius-md);
  font-size: var(--text-xs);
  font-family: var(--font-mono);
  font-weight: var(--font-medium);
  color: var(--dark-200);
  white-space: nowrap;
`;

export const ResourceList = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
`;

export const ResourceLink = styled.a`
  ${glassSurface}
  ${glassSurfaceHover}
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-3);
  min-height: 48px;
  padding: var(--spacing-3) var(--spacing-4);
  border-radius: var(--radius-lg);
  text-decoration: none;
  color: var(--dark-200);

  &:hover {
    color: var(--accent-text);
  }
`;

export const ResourceLabel = styled.span`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-3);
  min-width: 0;
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  line-height: 1.45;

  svg {
    width: 16px;
    height: 16px;
    flex-shrink: 0;
    color: var(--accent-text);
  }

  span {
    overflow-wrap: break-word;
  }
`;

export const ResourceHint = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  color: var(--dark-400);

  svg {
    width: 14px;
    height: 14px;
  }
`;

/* ─── Prev / Next Navigation ──────────────────────────────────────────────── */

export const PrevNextNav = styled.nav`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-4);
  padding-top: var(--spacing-10);
  margin-top: var(--spacing-4);
  border-top: 1px solid var(--hairline);

  @media (max-width: 640px) {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--spacing-3);
    padding-top: var(--spacing-8);
  }
`;

export const NeighbourCard = styled(Link)<{ $align?: 'right' }>`
  ${glassSurface}
  ${glassSurfaceHover}
  display: flex;
  flex-direction: column;
  align-items: ${props => (props.$align === 'right' ? 'flex-end' : 'flex-start')};
  text-align: ${props => props.$align ?? 'left'};
  gap: 6px;
  padding: var(--spacing-5) var(--spacing-6);
  text-decoration: none;
  min-width: 0;

  @media (max-width: 640px) {
    align-items: flex-start;
    text-align: left;
    padding: var(--spacing-4) var(--spacing-5);
  }
`;

export const NeighbourDirection = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  letter-spacing: var(--tracking-wider);
  text-transform: uppercase;
  color: var(--dark-400);

  svg {
    width: 14px;
    height: 14px;
    transition: transform var(--transition-fast);
  }
`;

export const NeighbourTitle = styled.span`
  font-size: var(--text-base);
  font-weight: var(--font-semibold);
  color: var(--dark-100);
  letter-spacing: var(--tracking-tight);
  line-height: 1.3;
  transition: color var(--transition-fast);

  ${NeighbourCard}:hover & {
    color: var(--accent-text);
  }
`;

export const NeighbourMeta = styled.span`
  font-size: var(--text-xs);
  color: var(--dark-500);
`;
