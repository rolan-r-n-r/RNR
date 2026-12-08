import styled from 'styled-components';
import { Link } from 'react-router-dom';
import { surfaceBox, surfaceBoxHover, chipSurface } from '../../styles/surfaces';
import { buttonStyles, ButtonVariant, ButtonSize } from '../../components/layout/primitives';

export const CaseStudyWrapper = styled.div`
  padding-top: calc(var(--nav-height) + var(--spacing-8));
  padding-bottom: var(--spacing-20);

  @media (max-width: 768px) {
    padding-top: calc(var(--nav-height) + var(--spacing-5));
    padding-bottom: var(--spacing-14);
  }
`;

export const BackLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--text-muted);
  min-height: 40px;
  padding: var(--spacing-1) 0;
  margin: 0 0 var(--spacing-4);
  text-decoration: none;
  transition: color var(--transition-fast);

  &:hover {
    color: var(--accent-text);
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
  gap: var(--spacing-12);
  align-items: center;
  padding: var(--spacing-4) 0 var(--spacing-12);
  border-top: 1px solid var(--border-default);
  border-bottom: 1px solid var(--border-default);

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
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  font-weight: var(--font-semibold);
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

export const HeroTitle = styled.h1`
  font-family: var(--font-display);
  font-size: clamp(2.25rem, 1.4rem + 2.9vw, 3.8rem);
  font-weight: var(--font-semibold);
  font-stretch: 102%;
  color: var(--text-primary);
  letter-spacing: var(--tracking-tighter);
  line-height: var(--leading-none);
  margin-bottom: var(--spacing-5);
  overflow-wrap: break-word;
`;

export const HeroDescription = styled.p`
  font-size: var(--text-lg);
  line-height: var(--leading-relaxed);
  color: var(--text-secondary);
  max-width: 56ch;
  margin-bottom: var(--spacing-7);
`;

export const HeroActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-3);
  width: 100%;
`;

export const ActionLink = styled.a<{ $primary?: boolean; $variant?: ButtonVariant; $size?: ButtonSize }>`
  ${buttonStyles}

  svg {
    width: 15px;
    height: 15px;
    flex-shrink: 0;
  }

  @media (max-width: 640px) {
    flex: 1 1 auto;
  }
`;

export const MetaStrip = styled.dl`
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--spacing-4) var(--spacing-6);
  width: 100%;
  margin-top: var(--spacing-8);
  padding-top: var(--spacing-5);
  border-top: 1px solid var(--border-default);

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
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--text-muted);
`;

export const MetaValue = styled.dd`
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--text-primary);
  line-height: 1.4;
  overflow-wrap: break-word;
`;

export const PreviewStage = styled.figure<{ $ratio?: 'square' | 'landscape' | 'banner'; $lightPlate?: boolean }>`
  margin: 0;
  width: 100%;
  aspect-ratio: ${props =>
    props.$ratio === 'square'
      ? '1 / 1'
      : props.$ratio === 'landscape'
        ? '3 / 2'
        : '4 / 3'};
  ${props => (props.$ratio === 'square' ? 'max-width: 380px; justify-self: end;' : '')}
  padding: var(--spacing-3);
  border: 1px solid var(--border-default);
  border-top: 2px solid var(--text-primary);
  border-radius: var(--radius-xs);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: clip;
  background: var(--surface-bg);

  @media (max-width: 768px) {
    max-width: ${props => (props.$ratio === 'square' ? '360px' : '560px')};
    justify-self: center;
    margin: 0 auto;
    padding: var(--spacing-2);
  }
`;

export const PreviewFrame = styled.div<{ $ratio: 'square' | 'landscape' | 'banner'; $lightPlate?: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: clip;
  border-radius: var(--radius-xs);
  width: 100%;
  height: 100%;
  background: ${props => (props.$lightPlate ? 'var(--media-plate-bg)' : 'var(--bg-secondary)')};

  ${props => {
    if (props.$ratio === 'banner') {
      return `
        padding: var(--spacing-6);
      `;
    }
    return '';
  }}

  img {
    width: 100%;
    height: 100%;
    object-fit: ${props => (props.$ratio === 'banner' ? 'contain' : 'cover')};
    mix-blend-mode: ${props => (props.$lightPlate ? 'multiply' : 'normal')};
    object-position: center;
    display: block;
  }
`;

export const SpecStage = styled.aside`
  background: var(--bg-blueprint);
  border: 1px solid var(--border-default);
  border-top: 2px solid var(--text-primary);
  border-radius: var(--radius-xs);
  width: 100%;
  padding: var(--spacing-6);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);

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
  border-bottom: 1px solid var(--border-default);
`;

export const SpecTitle = styled.span`
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  font-weight: var(--font-semibold);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--text-primary);
`;

export const SpecTag = styled.span`
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  color: var(--accent-text);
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
  border-bottom: 1px solid var(--hairline);

  &:last-child {
    padding-bottom: 0;
    border-bottom: none;
  }

  dt {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    letter-spacing: var(--tracking-wider);
    text-transform: uppercase;
    color: var(--text-muted);
    flex-shrink: 0;
  }

  dd {
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    font-weight: var(--font-medium);
    color: var(--text-primary);
    text-align: right;
  }
`;

/* ─── Sections ────────────────────────────────────────────────────────────── */

export const SectionBand = styled.section`
  padding: var(--spacing-12) 0;
  border-bottom: 1px solid var(--border-default);

  &:last-of-type {
    border-bottom: none;
  }

  @media (max-width: 768px) {
    padding: var(--spacing-8) 0;
  }
`;

export const SectionHeading = styled.h2`
  font-family: var(--font-display);
  font-size: var(--text-2xl);
  font-weight: var(--font-semibold);
  font-stretch: 98%;
  color: var(--text-primary);
  letter-spacing: var(--tracking-tight);
  line-height: 1.18;
  margin-bottom: var(--spacing-6);
`;

export const SectionSubheading = styled.h3`
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  font-stretch: 98%;
  color: var(--text-primary);
  letter-spacing: var(--tracking-tight);
  line-height: 1.3;
`;

/* ─── Overview ────────────────────────────────────────────────────────────── */

export const OverviewGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.9fr);
  gap: var(--spacing-12);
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
    line-height: var(--leading-body);
    color: var(--text-secondary);
    max-width: 64ch;
  }
`;

export const SnapshotList = styled.dl`
  ${surfaceBox}
  border-top: 2px solid var(--text-primary);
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
    font-size: var(--text-xs);
    font-weight: var(--font-medium);
    letter-spacing: var(--tracking-widest);
    text-transform: uppercase;
    color: var(--text-muted);
  }

  dd {
    font-size: var(--text-sm);
    line-height: 1.6;
    color: var(--text-primary);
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
  background: ${props => (props.$accent ? 'var(--surface-bg)' : 'var(--bg-secondary)')};
  border: 1px solid var(--border-default);
  border-top: 2px solid ${props => (props.$accent ? 'var(--accent-primary)' : 'var(--text-primary)')};
  border-radius: var(--radius-xs);
  padding: var(--spacing-7);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
  min-width: 0;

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
  width: 7px;
  height: 7px;
  border-radius: 1px;
  flex-shrink: 0;
  background: ${props => (props.$accent ? 'var(--accent-primary)' : 'var(--text-muted)')};
`;

export const PanelTitle = styled.h2`
  font-family: var(--font-display);
  font-size: var(--text-xl);
  font-weight: var(--font-semibold);
  font-stretch: 98%;
  color: var(--text-primary);
  letter-spacing: var(--tracking-tight);
`;

export const PanelBody = styled.p`
  font-size: var(--text-base);
  line-height: var(--leading-body);
  color: var(--text-secondary);
  max-width: 58ch;
`;

/* ─── Key Highlights (Drafted Spec Cells) ─────────────────────────────────── */

export const HighlightsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-8) var(--spacing-10);

  @media (max-width: 640px) {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--spacing-6);
  }
`;

export const HighlightCard = styled.article`
  padding-top: var(--spacing-5);
  border-top: 1px solid var(--border-default);
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-4);
  min-width: 0;
`;

export const HighlightIconBox = styled.span`
  width: 34px;
  height: 34px;
  border-radius: var(--radius-xs);
  background: var(--bg-blueprint);
  border: 1px solid var(--border-default);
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
    color: var(--text-secondary);
  }
`;

/* ─── Outcome / Results ───────────────────────────────────────────────────── */

export const OutcomeSurface = styled.div`
  background: var(--bg-blueprint);
  border: 1px solid var(--border-default);
  border-top: 2px solid var(--accent-primary);
  border-radius: var(--radius-xs);
  padding: var(--spacing-8);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-6);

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
  border-bottom: 1px solid var(--border-default);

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
  font-family: var(--font-display);
  font-variant-numeric: tabular-nums;
  font-size: clamp(1.35rem, 1.1rem + 0.8vw, 1.85rem);
  font-weight: var(--font-semibold);
  font-stretch: 96%;
  color: var(--accent-text);
  letter-spacing: var(--tracking-tight);
  line-height: 1.15;
`;

export const OutcomeLabel = styled.span`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: var(--tracking-wider);
  color: var(--text-muted);
  line-height: 1.4;
`;

export const OutcomeSummary = styled.p`
  font-size: var(--text-base);
  line-height: var(--leading-body);
  color: var(--text-primary);
  max-width: 70ch;
`;

/* ─── Closing Band: Learnings + Stack & Resources ─────────────────────────── */

export const ClosingGrid = styled.div`
  display: grid;
  grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
  gap: var(--spacing-12);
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
  font-family: var(--font-display);
  font-size: var(--text-xl);
  font-weight: var(--font-semibold);
  font-stretch: 98%;
  color: var(--text-primary);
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
    line-height: var(--leading-body);
    color: var(--text-secondary);
    max-width: 60ch;

    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0.65em;
      width: 6px;
      height: 6px;
      background: var(--accent-primary);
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
  font-family: var(--font-display);
  font-size: var(--text-xl);
  font-weight: var(--font-semibold);
  font-stretch: 98%;
  color: var(--text-primary);
  letter-spacing: var(--tracking-tight);
  margin-bottom: var(--spacing-4);
`;

export const TechBadgeList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-2);
  list-style: none;
  padding: 0;
  margin: 0;
`;

export const TechBadge = styled.li`
  ${chipSurface}
  display: inline-flex;
  align-items: center;
  min-height: 30px;
  padding: 4px 10px;
  border-radius: var(--radius-xs);
  font-size: var(--text-xs);
  font-family: var(--font-mono);
  font-weight: var(--font-normal);
  color: var(--text-secondary);
  white-space: nowrap;
`;

export const ResourceList = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
`;

export const ResourceLink = styled.a`
  ${surfaceBox}
  ${surfaceBoxHover}
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-3);
  min-height: 48px;
  padding: var(--spacing-3) var(--spacing-4);
  border-radius: var(--radius-xs);
  text-decoration: none;
  color: var(--text-primary);

  &:hover {
    color: var(--accent-text);
    border-color: var(--text-primary);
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
  font-size: var(--text-xs);
  color: var(--text-muted);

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
  border-top: 1px solid var(--border-default);

  @media (max-width: 640px) {
    grid-template-columns: minmax(0, 1fr);
    gap: var(--spacing-3);
    padding-top: var(--spacing-8);
  }
`;

export const NeighbourCard = styled(Link)<{ $align?: 'right' }>`
  ${surfaceBox}
  ${surfaceBoxHover}
  display: flex;
  flex-direction: column;
  align-items: ${props => (props.$align === 'right' ? 'flex-end' : 'flex-start')};
  text-align: ${props => props.$align ?? 'left'};
  gap: 6px;
  padding: var(--spacing-5) var(--spacing-6);
  text-decoration: none;
  min-width: 0;

  &:hover {
    border-color: var(--text-primary);
  }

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
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--text-muted);

  svg {
    width: 14px;
    height: 14px;
    transition: transform var(--transition-fast);
  }
`;

export const NeighbourTitle = styled.span`
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  font-stretch: 98%;
  color: var(--text-primary);
  letter-spacing: var(--tracking-tight);
  line-height: 1.25;
  transition: color var(--transition-fast);

  ${NeighbourCard}:hover & {
    color: var(--accent-text);
  }
`;

export const NeighbourMeta = styled.span`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--text-muted);
`;
