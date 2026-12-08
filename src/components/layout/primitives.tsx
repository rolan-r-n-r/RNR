import styled, { css } from 'styled-components';
import { m } from 'framer-motion';
import { chipSurface, controlBox, controlBoxHover } from '../../styles/surfaces';

/*
 * Shared layout & industrial editorial UI primitives.
 */

export const Container = styled.div`
  max-width: var(--content-max);
  margin: 0 auto;
  padding: 0 var(--spacing-4);

  @media (min-width: 640px)  { padding: 0 var(--spacing-6); }
  @media (min-width: 1024px) { padding: 0 var(--spacing-8); }
`;

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'tertiary' | 'destructive';
export type ButtonSize = 'sm' | 'md' | 'lg';

export const buttonStyles = css<{ $variant?: ButtonVariant; $size?: ButtonSize }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-2);
  border-radius: var(--radius-sm);
  font-family: var(--font-body);
  font-weight: var(--font-medium);
  letter-spacing: -0.005em;
  line-height: 1.2;
  transition:
    background var(--transition-fast),
    border-color var(--transition-fast),
    color var(--transition-fast);
  cursor: pointer;
  text-decoration: none;
  border: 1px solid transparent;

  ${props => {
    const size = props.$size || 'md';
    const sizeStyles: Record<ButtonSize, string> = {
      sm: 'min-height: 36px; padding: var(--spacing-2) var(--spacing-4); font-size: var(--text-sm);',
      md: 'min-height: 44px; padding: 0.6875rem var(--spacing-5); font-size: var(--text-sm);',
      lg: 'min-height: 48px; padding: 0.8125rem var(--spacing-6); font-size: var(--text-base);',
    };
    return sizeStyles[size];
  }}

  ${props => {
    const variant = props.$variant || 'primary';
    if (variant === 'primary') {
      return css`
        background: var(--cta-primary-bg);
        color: var(--cta-primary-fg);
        border-color: var(--cta-primary-bg);

        &:hover:not(:disabled) {
          background: var(--cta-primary-hover);
          border-color: var(--cta-primary-hover);
          color: var(--cta-primary-fg);
        }
        &:active:not(:disabled) {
          background: var(--cta-primary-press);
          border-color: var(--cta-primary-press);
        }
      `;
    }
    if (variant === 'secondary') {
      return css`
        ${controlBox}
        ${controlBoxHover}
        color: var(--text-primary);

        &:hover:not(:disabled) {
          color: var(--text-primary);
        }
      `;
    }
    if (variant === 'outline') {
      return css`
        background: transparent;
        color: var(--text-primary);
        border-color: var(--border-strong);

        &:hover:not(:disabled) {
          border-color: var(--accent-primary);
          color: var(--accent-text);
          background: var(--accent-subtle);
        }
        &:active:not(:disabled) {
          background: var(--accent-subtle-strong);
        }
      `;
    }
    if (variant === 'tertiary') {
      return css`
        background: transparent;
        color: var(--text-secondary);
        border-color: transparent;

        &:hover:not(:disabled) {
          color: var(--text-primary);
          background: var(--hover-bg);
        }
      `;
    }
    return css`
      background: rgba(var(--error-rgb), 0.10);
      color: var(--error);
      border-color: rgba(var(--error-rgb), 0.30);

      &:hover:not(:disabled) {
        background: rgba(var(--error-rgb), 0.18);
        border-color: var(--error);
      }
    `;
  }}
`;

export const Button = styled.button<{ $variant?: ButtonVariant; $size?: ButtonSize }>`
  ${buttonStyles}
`;

export const Badge = styled.span<{ $variant?: 'success' | 'warning' | 'error' | 'info' | 'neutral' }>`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-1);
  padding: 2px var(--spacing-2);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  letter-spacing: var(--tracking-wide);
  border-radius: var(--radius-xs);
  border: 1px solid;

  ${props => {
    const variant = props.$variant || 'neutral';
    const variants: Record<string, string> = {
      success: 'background: rgba(var(--success-rgb), 0.08); color: var(--success); border-color: rgba(var(--success-rgb), 0.28);',
      warning: 'background: rgba(var(--warning-rgb), 0.08); color: var(--warning); border-color: rgba(var(--warning-rgb), 0.28);',
      error:   'background: rgba(var(--error-rgb), 0.08);   color: var(--error);   border-color: rgba(var(--error-rgb), 0.28);',
      info:    'background: var(--accent-subtle); color: var(--accent-text); border-color: var(--accent-border);',
      neutral: 'background: var(--bg-blueprint); color: var(--text-secondary); border-color: var(--border-default);',
    };
    return variants[variant];
  }}
`;

export const MicroLabel = styled.p`
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  font-weight: var(--font-medium);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--accent-text);
`;

export const TechPill = styled.span`
  ${chipSurface}
  border-radius: var(--radius-xs);
  font-size: var(--text-xs);
  font-family: var(--font-mono);
  color: var(--text-secondary);
  padding: 2px 8px;
  line-height: 1.35;
`;

/* ── Page Register Bar ────────────────────────────────────────────────────── */
export const RegisterRow = styled(m.div)<{ $compact?: boolean; $compactMobile?: boolean }>`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: var(--spacing-4);
  padding-bottom: var(--spacing-4);
  border-bottom: 1px solid var(--border-default);
  margin-bottom: ${props => (props.$compact ? 'var(--spacing-6)' : 'var(--spacing-8)')};
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--text-muted);

  span:nth-child(2) {
    color: var(--text-primary);
  }

  span:last-child {
    text-align: right;
    color: var(--accent-text);
  }

  @media (max-width: 768px) {
    ${props => (props.$compactMobile
      ? `
        grid-template-columns: 1fr auto;
        gap: var(--spacing-1) var(--spacing-4);
        margin-bottom: var(--spacing-6);

        span:nth-child(2) { display: none; }
        span:last-child { text-align: right; }
      `
      : `
        grid-template-columns: 1fr;
        gap: var(--spacing-1);
        margin-bottom: var(--spacing-6);

        span:last-child { text-align: left; }
      `)}
  }

  @media (max-width: 480px) {
    ${props => (props.$compactMobile
      ? `
        grid-template-columns: 1fr;
        span:last-child { text-align: left; }
      `
      : '')}
  }
`;

/* ── Swiss Architectural Section Heading ───────────────────────────────────── */
const SectionHeadRoot = styled.div`
  display: grid;
  grid-template-columns: 200px minmax(0, 1fr) auto;
  align-items: baseline;
  gap: var(--spacing-4) var(--spacing-6);
  padding-top: var(--spacing-4);
  border-top: 2px solid var(--text-primary);
  margin-bottom: var(--spacing-10);

  @media (max-width: 768px) {
    grid-template-columns: 1fr auto;
    gap: var(--spacing-2) var(--spacing-4);
    margin-bottom: var(--spacing-7);
  }
`;

const SectionLabelWrap = styled.div`
  @media (max-width: 768px) {
    grid-column: 1 / -1;
  }
`;

const SectionH2 = styled.h2`
  font-family: var(--font-display);
  font-size: var(--text-3xl);
  font-weight: var(--font-semibold);
  font-stretch: 102%;
  letter-spacing: var(--tracking-tight);
  color: var(--text-primary);
  line-height: var(--leading-tight);
`;

const SectionAside = styled.div`
  flex-shrink: 0;
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  letter-spacing: var(--tracking-wider);
  text-transform: uppercase;
  color: var(--text-muted);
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
      <SectionLabelWrap>
        {label && <MicroLabel>{label}</MicroLabel>}
      </SectionLabelWrap>
      <SectionH2>{title}</SectionH2>
      {aside && <SectionAside>{aside}</SectionAside>}
    </SectionHeadRoot>
  );
}
