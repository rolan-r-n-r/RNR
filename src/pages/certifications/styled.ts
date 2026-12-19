import styled from 'styled-components';
import { m } from 'framer-motion';
import { surfaceBox, surfaceBoxHover } from '../../styles/surfaces';

/* Industrial Editorial styled-components for the Certifications & Learning page. */

export const PageWrapper = styled.div`
  padding-top: calc(var(--nav-height) + var(--spacing-8));
  padding-bottom: var(--spacing-20);
  min-height: 100vh;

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
  font-size: clamp(2.25rem, 1.35rem + 3.2vw, 4.1rem);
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
  max-width: 56ch;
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

/* ─── Filter bar ──────────────────────────────────────────────────────────── */

export const FilterBar = styled(m.div)`
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: var(--spacing-6);
  border-bottom: 1px solid var(--border-default);
  margin-bottom: var(--spacing-10);
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: none;
  -ms-overflow-style: none;
  &::-webkit-scrollbar { display: none; }

  @media (max-width: 640px) {
    gap: var(--spacing-4);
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

/* ─── Certificate collection grid ─────────────────────────────────────────── */

export const CertGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-6);
  align-items: stretch;

  @media (max-width: 1120px) {
    grid-template-columns: 1fr;
    gap: var(--spacing-5);
  }
`;

export const CertCard = styled(m.article)<{ $tierOne?: boolean }>`
  ${surfaceBox}
  ${surfaceBoxHover}
  border-top: 2px solid ${props => (props.$tierOne ? 'var(--accent-primary)' : 'var(--text-primary)')};
  display: grid;
  grid-template-columns: minmax(0, 42fr) minmax(0, 58fr);
  gap: var(--spacing-4);
  padding: var(--spacing-4);
  overflow: hidden;
  min-width: 0;

  &:hover {
    border-top-color: ${props => (props.$tierOne ? 'var(--accent-primary)' : 'var(--text-primary)')};
  }

  @media (max-width: 1120px) {
    grid-template-columns: minmax(0, 40fr) minmax(0, 60fr);
    gap: var(--spacing-5);
    padding: var(--spacing-5);
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
    gap: var(--spacing-4);
    padding: var(--spacing-4);
  }
`;

export const CertPreviewButton = styled.button`
  align-self: start;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-width: 0;
  aspect-ratio: 4 / 3;
  background: var(--bg-secondary);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-sm);
  padding: 4px;
  cursor: pointer;
  overflow: hidden;
  transition: background var(--transition-fast), border-color var(--transition-fast);

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
    object-position: center;
    border-radius: var(--radius-xs);
    transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  }

  &:hover,
  &:focus-visible {
    background: var(--hover-bg);
    border-color: var(--border-strong);
  }

  &:hover img,
  &:focus-visible img {
    transform: scale(1.015);
  }

  &:focus-visible {
    outline: 2px solid var(--focus-ring);
    outline-offset: 2px;
  }
`;

export const CertBody = styled.div`
  padding: 0 0 0 var(--spacing-4);
  border-left: 1px solid var(--border-default);
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;

  @media (max-width: 1120px) {
    padding: 0 0 0 var(--spacing-5);
    gap: var(--spacing-2);
  }

  @media (max-width: 640px) {
    padding: 0;
    border-left: none;
  }
`;

export const CertTopMeta = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-2);
  flex-wrap: wrap;
`;

export const CertTypeTag = styled.span`
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  font-weight: var(--font-medium);
  letter-spacing: var(--tracking-wider);
  text-transform: uppercase;
  color: var(--accent-text);
  padding: 2px 6px;
  border: 1px solid var(--accent-border);
  background: var(--accent-subtle);
  border-radius: var(--radius-xs);
`;

export const CertMetaRight = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  letter-spacing: var(--tracking-wide);
  text-transform: uppercase;
  color: var(--text-muted);
  font-variant-numeric: tabular-nums;
`;

export const IssuerRow = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  min-width: 0;
`;

export const IssuerBadge = styled.span`
  width: 26px;
  height: 26px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-secondary);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-xs);
  color: var(--text-primary);
  flex-shrink: 0;
`;

export const IssuerText = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 1px;
`;

export const IssuerTitle = styled.span`
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--text-primary);
  line-height: 1.25;
`;

export const IssuerSub = styled.span`
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  letter-spacing: var(--tracking-wide);
  color: var(--text-muted);
`;

export const CertTitle = styled.h3`
  font-family: var(--font-display);
  font-size: clamp(1.02rem, 0.94rem + 0.28vw, 1.18rem);
  font-weight: var(--font-semibold);
  font-stretch: 98%;
  color: var(--text-primary);
  letter-spacing: var(--tracking-tight);
  line-height: 1.2;
`;

export const CertDescription = styled.p`
  font-size: var(--text-sm);
  color: var(--text-secondary);
  line-height: 1.44;
`;

export const TopicLine = styled.p`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--text-muted);
  line-height: 1.38;
`;

export const CertActions = styled.div`
  margin-top: auto;
  padding-top: var(--spacing-2);
  border-top: 1px solid var(--hairline);
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--spacing-2);
`;

export const ViewCertButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 36px;
  padding: 0 var(--spacing-2);
  margin-left: calc(var(--spacing-2) * -1);
  border-radius: var(--radius-xs);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  letter-spacing: var(--tracking-wider);
  text-transform: uppercase;
  color: var(--accent-text);
  background: transparent;
  border: none;
  cursor: pointer;
  transition: color var(--transition-fast), background var(--transition-fast);

  &:hover {
    color: var(--text-primary);
    background: var(--hover-bg);
  }

  @media (max-width: 768px) {
    min-height: 44px;
  }
`;

export const VerifyLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-height: 36px;
  padding: 0 var(--spacing-2);
  margin-right: calc(var(--spacing-2) * -1);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  letter-spacing: var(--tracking-wide);
  text-transform: uppercase;
  color: var(--text-secondary);
  text-decoration: none;
  transition: color var(--transition-fast);

  &:hover {
    color: var(--text-primary);
    text-decoration: underline;
  }

  svg {
    width: 14px;
    height: 14px;
    opacity: 0.8;
  }

  @media (max-width: 768px) {
    min-height: 44px;
  }
`;
