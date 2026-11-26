import styled, { css } from 'styled-components';
import { chipSurface, glassControl, glassControlHover } from '../../styles/surfaces';

/*
 * Shared layout primitives (consolidated from the legacy GlobalStyle module).
 */

export const Container = styled.div`
  max-width: var(--content-max);
  margin: 0 auto;
  padding: 0 var(--spacing-4);

  @media (min-width: 640px)  { padding: 0 var(--spacing-6); }
  @media (min-width: 1024px) { padding: 0 var(--spacing-8); }
`;

export const Button = styled.button<{ $variant?: 'primary' | 'secondary' | 'outline'; $size?: 'sm' | 'md' | 'lg' }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-2);
  border-radius: var(--radius-md);
  font-weight: var(--font-medium);
  transition: background var(--transition-fast), border-color var(--transition-fast), color var(--transition-fast), box-shadow var(--transition-fast);
  cursor: pointer;
  text-decoration: none;
  border: 1px solid transparent;

  ${props => {
    const size = props.$size || 'md';
    const sizeStyles: Record<string, string> = {
      sm: 'padding: var(--spacing-2) var(--spacing-4); font-size: var(--text-sm);',
      md: 'padding: var(--spacing-3) var(--spacing-6); font-size: var(--text-base);',
      lg: 'padding: var(--spacing-4) var(--spacing-8); font-size: var(--text-lg);'
    };
    return sizeStyles[size];
  }}

  ${props => {
    const variant = props.$variant || 'primary';
    if (variant === 'primary') {
      return `
        background: var(--accent-fill);
        color: #ffffff;
        border: 1px solid transparent;
        box-shadow: var(--shadow-sm), var(--control-highlight);

        &:hover { background: var(--accent-fill-hover); }
        &:active { background: var(--accent-fill-press); }
      `;
    } else if (variant === 'secondary') {
      return css`
        ${glassControl}
        ${glassControlHover}
        color: var(--dark-100);
      `;
    } else if (variant === 'outline') {
      return `
        background: transparent;
        color: var(--dark-200);
        border-color: var(--border-strong);

        &:hover {
          border-color: var(--accent-primary);
          color: var(--accent-text);
        }
        &:active { background: var(--accent-subtle); }
      `;
    }
  }}
`;

export const Badge = styled.span<{ $variant?: 'success' | 'warning' | 'error' | 'info' }>`
  display: inline-flex;
  align-items: center;
  padding: var(--spacing-1) var(--spacing-3);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  border-radius: var(--radius-sm);
  border: 1px solid;

  ${props => {
    const variant = props.$variant || 'info';
    const variants: Record<string, string> = {
      success: 'background: rgba(63,185,80,0.10); color: var(--success); border-color: rgba(63,185,80,0.30);',
      warning: 'background: rgba(210,153,34,0.10); color: var(--warning); border-color: rgba(210,153,34,0.30);',
      error:   'background: rgba(248,81,73,0.10);  color: var(--error);   border-color: rgba(248,81,73,0.30);',
      info:    'background: var(--accent-subtle); color: var(--accent-text); border-color: var(--accent-border);'
    };
    return variants[variant];
  }}
`;

// ── Eyebrow / micro-label ──────────────────────────────────────────────────
export const MicroLabel = styled.p`
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  font-weight: var(--font-medium);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--dark-400);
`;

// ── Tech / stack pill ───────────────────────────────────────────────────────
// Shared across Home featured cards and the Projects list. Mono micro-label
// styling so stack tags read as code, consistent with the eyebrow system.
export const TechPill = styled.span`
  ${chipSurface}
  border-radius: var(--radius-sm);
  font-size: var(--text-2xs);
  font-family: var(--font-mono);
  color: var(--dark-400);
  padding: 2px 8px;
`;

// ── Section heading (real <h2>) ─────────────────────────────────────────────
const SectionHeadRoot = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--spacing-4);
  margin-bottom: var(--spacing-10);

  @media (max-width: 640px) {
    margin-bottom: var(--spacing-7);
  }
`;

const SectionHeadMain = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
`;

const SectionH2 = styled.h2`
  font-size: var(--text-3xl);
  font-weight: var(--font-bold);
  letter-spacing: var(--tracking-tight);
  color: var(--dark-50);

  @media (max-width: 640px) {
    font-size: var(--text-2xl);
  }
`;

const SectionAside = styled.div`
  flex-shrink: 0;
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  letter-spacing: var(--tracking-wide);
  text-transform: uppercase;
  color: var(--dark-500);
`;

interface SectionHeadingProps {
  label?: string;
  title: React.ReactNode;
  aside?: React.ReactNode;
  className?: string;
}

export function SectionHeading({ label, title, aside, className }: SectionHeadingProps) {
  return (
    <SectionHeadRoot className={className}>
      <SectionHeadMain>
        {label && <MicroLabel>{label}</MicroLabel>}
        <SectionH2>{title}</SectionH2>
      </SectionHeadMain>
      {aside && <SectionAside>{aside}</SectionAside>}
    </SectionHeadRoot>
  );
}
