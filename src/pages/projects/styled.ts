import styled from 'styled-components';
import { m } from 'framer-motion';

/* Industrial Editorial styled-components for the Projects index page. */

/* ─── Page hero & register ────────────────────────────────────────────────── */

export const PageWrapper = styled.div`
  padding-top: calc(var(--nav-height) + var(--spacing-8));
  padding-bottom: var(--spacing-20);

  @media (max-width: 768px) {
    padding-top: calc(var(--nav-height) + var(--spacing-6));
    padding-bottom: var(--spacing-16);
  }
`;

export const HeroRow = styled.div`
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--spacing-8);
  padding: var(--spacing-4) 0 var(--spacing-10);
  border-bottom: 1px solid var(--border-default);
  margin-bottom: var(--spacing-6);

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-6);
    padding: var(--spacing-2) 0 var(--spacing-8);
  }
`;

export const HeroLeft = styled(m.div)`
  min-width: 0;
`;

export const PageLabel = styled.p`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  font-weight: var(--font-medium);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--accent-text);
  margin-bottom: var(--spacing-3);

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    background: var(--accent-primary);
    flex-shrink: 0;
  }
`;

export const PageTitle = styled(m.h1)`
  font-family: var(--font-display);
  font-size: clamp(2.4rem, 1.4rem + 3.4vw, 4.4rem);
  font-weight: var(--font-semibold);
  font-stretch: 104%;
  color: var(--text-primary);
  letter-spacing: var(--tracking-tighter);
  line-height: var(--leading-none);
  margin-bottom: var(--spacing-4);
`;

export const PageSubtitle = styled(m.p)`
  font-size: var(--text-lg);
  color: var(--text-secondary);
  max-width: 52ch;
  line-height: var(--leading-relaxed);

  @media (max-width: 640px) {
    font-size: var(--text-base);
  }
`;

export const HeroRight = styled(m.div)`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  flex-shrink: 0;

  @media (max-width: 768px) {
    align-items: flex-start;
    width: 100%;
  }
`;

export const HeroStatsRow = styled.div`
  display: grid;
  grid-auto-flow: column;
  align-items: center;
  background: var(--surface-bg);
  border: 1px solid var(--border-default);
  border-top: 2px solid var(--text-primary);

  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const StatBlock = styled.div`
  padding: var(--spacing-3) var(--spacing-5);
  text-align: right;

  @media (max-width: 768px) {
    text-align: left;
    padding: var(--spacing-3) var(--spacing-4);
  }

  @media (max-width: 420px) {
    padding: var(--spacing-2) var(--spacing-3);
  }
`;

export const StatNumber = styled.span`
  display: block;
  font-family: var(--font-display);
  font-variant-numeric: tabular-nums;
  font-size: var(--text-3xl);
  font-weight: var(--font-semibold);
  font-stretch: 96%;
  color: var(--text-primary);
  letter-spacing: var(--tracking-tight);
  line-height: 1;
`;

export const StatLabel = styled.span`
  display: block;
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  letter-spacing: var(--tracking-wider);
  text-transform: uppercase;
  color: var(--text-muted);
  margin-top: 6px;

  @media (max-width: 420px) {
    font-size: var(--text-2xs);
  }
`;

export const StatSeparator = styled.div`
  width: 1px;
  height: 100%;
  background: var(--border-default);
`;

/* ─── Filter bar (Technical Specification Tabs) ───────────────────────────── */

export const FilterBar = styled(m.div)`
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: var(--spacing-6);
  border-bottom: 1px solid var(--border-default);
  margin-bottom: var(--spacing-12);
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar { display: none; }

  @media (max-width: 640px) {
    gap: var(--spacing-3);
    margin-bottom: var(--spacing-8);
  }
`;

export const FilterTab = styled.button<{ $active: boolean }>`
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
  padding: var(--spacing-3) 0;
  margin-bottom: -1px;
  min-height: 44px;
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  letter-spacing: var(--tracking-wider);
  text-transform: uppercase;
  font-weight: ${props => (props.$active ? 'var(--font-semibold)' : 'var(--font-normal)')};
  cursor: pointer;
  white-space: nowrap;
  background: transparent;
  border: none;
  border-bottom: 2px solid ${props => (props.$active ? 'var(--accent-primary)' : 'transparent')};
  color: ${props => (props.$active ? 'var(--text-primary)' : 'var(--text-muted)')};
  transition: color var(--transition-fast), border-color var(--transition-fast);

  &:hover {
    color: var(--text-primary);
  }

  @media (max-width: 420px) {
    gap: 5px;
    font-size: var(--text-2xs);
    letter-spacing: var(--tracking-wide);
  }
`;

export const FilterCount = styled.span<{ $active: boolean }>`
  font-size: var(--text-xs);
  font-family: var(--font-mono);
  font-variant-numeric: tabular-nums;
  color: ${props => (props.$active ? 'var(--accent-text)' : 'var(--text-muted)')};
`;

/* ─── Featured section (Asymmetric Industrial Bays) ───────────────────────── */

export const FeaturedList = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-8);
  margin-bottom: var(--spacing-16);

  @media (max-width: 768px) {
    gap: var(--spacing-6);
    margin-bottom: var(--spacing-12);
  }
`;

export const FeaturedItem = styled(m.article)<{ $lead?: boolean; $reversed?: boolean }>`
  display: grid;
  grid-template-columns: ${props =>
    props.$lead
      ? 'minmax(0, 1.15fr) 420px'
      : props.$reversed
        ? '370px minmax(0, 1fr)'
        : 'minmax(0, 1fr) 370px'};
  background: var(--surface-bg);
  border: 1px solid var(--border-default);
  border-top: 2px solid ${props => (props.$lead ? 'var(--accent-primary)' : 'var(--text-primary)')};
  border-radius: var(--radius-xs);
  overflow: hidden;
  transition: border-color var(--transition-fast), background var(--transition-fast);

  &:hover {
    background: var(--surface-bg-hover);
    border-color: var(--border-strong);
    border-top-color: ${props => (props.$lead ? 'var(--accent-primary)' : 'var(--text-primary)')};
  }

  @media (max-width: 1024px) {
    grid-template-columns: ${props =>
      props.$reversed ? '300px minmax(0, 1fr)' : 'minmax(0, 1fr) 300px'};
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const FeaturedContent = styled.div<{ $reversed?: boolean }>`
  padding: var(--spacing-8);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--spacing-6);
  border-right: ${props => (props.$reversed ? 'none' : '1px solid var(--border-default)')};
  border-left: ${props => (props.$reversed ? '1px solid var(--border-default)' : 'none')};
  order: ${props => (props.$reversed ? 2 : 0)};
  min-width: 0;

  @media (max-width: 768px) {
    order: 0;
    border-right: none;
    border-left: none;
    border-top: 1px solid var(--border-default);
    padding: var(--spacing-5);
    gap: var(--spacing-5);
  }
`;

export const FeaturedMeta = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-3);
  flex-wrap: wrap;
`;

export const FeaturedIndex = styled.span<{ $lead?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  font-weight: var(--font-semibold);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: ${props => (props.$lead ? 'var(--accent-text)' : 'var(--text-muted)')};

  ${props => props.$lead && `
    &::before {
      content: '';
      width: 6px;
      height: 6px;
      background: var(--accent-primary);
    }
  `}
`;

export const FeaturedCategoryTag = styled.span`
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  font-weight: var(--font-medium);
  letter-spacing: var(--tracking-wider);
  text-transform: uppercase;
  color: var(--text-muted);
  padding: 2px 7px;
  border: 1px solid var(--border-default);
  background: var(--bg-base);
`;

export const FeaturedTitle = styled.h3<{ $lead?: boolean }>`
  font-family: var(--font-display);
  font-size: ${props => (props.$lead ? 'clamp(1.75rem, 2.8vw, 2.4rem)' : 'clamp(1.45rem, 2.2vw, 1.85rem)')};
  font-weight: var(--font-semibold);
  font-stretch: 98%;
  color: var(--text-primary);
  letter-spacing: var(--tracking-tight);
  line-height: 1.12;
`;

export const FeaturedTitleButton = styled.button`
  font: inherit;
  color: inherit;
  letter-spacing: inherit;
  line-height: inherit;
  text-align: left;
  background: none;
  border: none;
  padding: 0;
  cursor: pointer;
  text-decoration: none;
  transition: color var(--transition-fast);

  &:hover { color: var(--accent-text); }
`;

export const FeaturedProblem = styled.p`
  font-size: var(--text-sm);
  color: var(--text-secondary);
  line-height: var(--leading-relaxed);
  max-width: 60ch;
`;

export const FeaturedBottom = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
`;

export const FeaturedTechList = styled.p`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--text-muted);
  line-height: 1.5;
`;

export const FeaturedLinksRow = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-4);
  flex-wrap: wrap;
  padding-top: var(--spacing-3);
  border-top: 1px solid var(--hairline);
`;

export const InlineLink = styled.a`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  letter-spacing: var(--tracking-wide);
  text-transform: uppercase;
  font-weight: var(--font-medium);
  color: var(--text-secondary);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  gap: 5px;
  transition: color var(--transition-fast);

  &:hover { color: var(--text-primary); }

  svg { width: 14px; height: 14px; opacity: 0.75; }

  @media (max-width: 640px) {
    min-height: 44px;
  }
`;

export const ViewCaseStudyBtn = styled.button`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  letter-spacing: var(--tracking-wider);
  text-transform: uppercase;
  font-weight: var(--font-semibold);
  color: var(--accent-text);
  background: transparent;
  border: none;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  margin-left: auto;
  gap: 5px;
  text-decoration: none;
  transition: color var(--transition-fast);

  &:hover {
    color: var(--text-primary);
    text-decoration: underline;
  }

  @media (max-width: 640px) {
    min-height: 44px;
  }
`;

export const FeaturedImagePane = styled.div<{ $contain?: boolean; $darkContain?: boolean; $reversed?: boolean }>`
  position: relative;
  overflow: hidden;
  background: ${props =>
    props.$contain
      ? 'var(--media-plate-bg)'
      : props.$darkContain
        ? '#0D0D0F'
        : 'var(--bg-secondary)'};
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  min-height: 240px;
  order: ${props => (props.$reversed ? 1 : 0)};

  img {
    position: absolute;
    inset: ${props => (props.$contain ? 'var(--spacing-6)' : '0')};
    width: ${props => (props.$contain ? 'calc(100% - var(--spacing-6) * 2)' : '100%')};
    height: ${props => (props.$contain ? 'calc(100% - var(--spacing-6) * 2)' : '100%')};
    max-width: none;
    object-fit: ${props => (props.$contain || props.$darkContain ? 'contain' : 'cover')};
    mix-blend-mode: ${props => (props.$contain ? 'multiply' : 'normal')};
    display: block;
    transition: opacity var(--transition-normal), transform 0.5s cubic-bezier(0.22, 1, 0.36, 1);
  }

  ${FeaturedItem}:hover & img {
    transform: scale(1.025);
  }

  @media (max-width: 768px) {
    order: -1;
    height: auto;
    aspect-ratio: 16 / 10;
    min-height: 190px;
    max-height: 250px;
  }
`;

export const ImagePlaceholder = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-3);
  background: var(--bg-blueprint);
  min-height: 240px;
  color: var(--text-muted);
`;

export const PlaceholderIcon = styled.span`
  opacity: 0.65;
  color: var(--text-primary);
  display: inline-flex;
`;

export const PlaceholderCat = styled.span`
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  font-weight: var(--font-medium);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--text-muted);
`;

/* ─── All projects framed index ledger ────────────────────────────────────── */

export const ProjectsTableSection = styled.div``;

export const TableFrame = styled.div`
  background: var(--surface-bg);
  border: 1px solid var(--border-default);
  border-top: 2px solid var(--text-primary);
`;

export const TableHeader = styled.div`
  display: grid;
  grid-template-columns: 1fr 160px 220px 48px;
  gap: var(--spacing-4);
  padding: var(--spacing-3) var(--spacing-6);
  background: var(--bg-secondary);
  border-bottom: 1px solid var(--border-default);

  @media (max-width: 1024px) { grid-template-columns: 1fr 150px 48px; }
  @media (max-width: 640px) { display: none; }
`;

export const TableHeaderCell = styled.span`
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  font-weight: var(--font-semibold);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--text-muted);
`;

export const TableBody = styled(m.div)`
  display: flex;
  flex-direction: column;
`;

export const TableRow = styled(m.div)`
  position: relative;
  display: grid;
  grid-template-columns: 1fr 160px 220px 48px;
  gap: var(--spacing-4);
  align-items: center;
  padding: var(--spacing-5) var(--spacing-6);
  border-bottom: 1px solid var(--border-default);
  cursor: pointer;
  transition: background var(--transition-fast);

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    background: var(--surface-bg-hover);
    .row-arrow { color: var(--accent-text); transform: translateX(3px); }
    .row-name { color: var(--accent-text); }
  }

  &:has(a:focus-visible) {
    outline: 2px solid var(--focus-ring);
    outline-offset: -2px;
  }

  @media (max-width: 1024px) {
    grid-template-columns: 1fr 150px 48px;
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr auto;
    align-items: start;
    gap: var(--spacing-3);
    padding: var(--spacing-4);
  }
`;

export const RowTitle = styled.div`
  display: flex;
  align-items: baseline;
  gap: var(--spacing-3);
  min-width: 0;
`;

export const RowIcon = styled.span`
  color: var(--text-muted);
  flex-shrink: 0;
  display: inline-flex;
  transform: translateY(2px);
`;

export const RowTitleText = styled.div`
  min-width: 0;
`;

export const RowName = styled.h3`
  a {
    color: inherit;
    text-decoration: none;
    display: inline-flex;
    align-items: center;
    min-height: 24px;
    transition: color var(--transition-fast);

    &::after {
      content: '';
      position: absolute;
      inset: 0;
    }

    &:focus-visible {
      outline: none;
    }

    @supports not selector(:has(*)) {
      &:focus-visible {
        outline: 2px solid var(--focus-ring);
        outline-offset: 2px;
        border-radius: var(--radius-xs);
      }
    }
  }
  font-family: var(--font-display);
  font-size: var(--text-xl);
  font-weight: var(--font-semibold);
  font-stretch: 98%;
  color: var(--text-primary);
  letter-spacing: var(--tracking-tight);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.25;
`;

export const RowProblem = styled.p`
  font-size: var(--text-xs);
  color: var(--text-secondary);
  margin-top: 4px;
  max-width: 62ch;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;

  @media (max-width: 640px) {
    -webkit-line-clamp: 2;
    margin-top: 6px;
  }
`;

export const RowMobileMeta = styled.div`
  display: none;

  @media (max-width: 640px) {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px 6px;
    margin-top: 4px;
    font-family: var(--font-mono);
    font-size: var(--text-xs);
    color: var(--text-muted);

    span:first-child {
      color: var(--accent-text);
    }
  }
`;

export const RowCategory = styled.span`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--text-secondary);
  white-space: nowrap;

  @media (max-width: 640px) { display: none; }
`;

export const RowTech = styled.span`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--text-muted);

  @media (max-width: 1024px) { display: none; }
`;

export const RowArrow = styled.span`
  font-family: var(--font-mono);
  font-size: var(--text-base);
  color: var(--text-muted);
  transition: color var(--transition-fast), transform var(--transition-fast);
  justify-self: end;
  flex-shrink: 0;
`;
