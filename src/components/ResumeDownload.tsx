import React, { useCallback, useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { m, AnimatePresence } from 'framer-motion';
import { Button, ButtonSize } from './layout/primitives';
import { panelBox, controlBox } from '../styles/surfaces';
import { DownloadSVG } from './icons';

interface ResumeDownloadProps {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: ButtonSize;
  tooltipPosition?: 'top' | 'right' | 'bottom' | 'left';
  showTooltip?: boolean;
  className?: string;
  /** Notified whenever the preview opens or closes (hover, focus or Escape). */
  onPreviewChange?: (previewing: boolean) => void;
}

const ResumeButtonWrapper = styled.div`
  position: relative;
  display: inline-block;

  @media (max-width: 480px) {
    width: 100%;
    a {
      width: 100%;
      justify-content: center;
    }
  }
`;

const PreviewTooltip = styled(m.div)<{ $position: 'top' | 'right' | 'bottom' | 'left' }>`
  position: absolute;
  z-index: 1000;
  pointer-events: none;

  ${props => {
    switch (props.$position) {
      case 'top':
        return `
          bottom: calc(100% + 12px);
          left: 50%;
          transform: translateX(-50%);
        `;
      case 'right':
        return `
          left: calc(100% + 12px);
          top: 50%;
          transform: translateY(-50%);
        `;
      case 'bottom':
        return `
          top: calc(100% + 12px);
          left: 50%;
          transform: translateX(-50%);
        `;
      case 'left':
        return `
          right: calc(100% + 12px);
          top: 50%;
          transform: translateY(-50%);
        `;
    }
  }}

  @media (max-width: 768px) {
    display: none;
  }
`;

const PreviewCard = styled.div`
  ${panelBox}
  border-top: 2px solid var(--accent-primary);
  border-radius: var(--radius-xs);
  padding: var(--spacing-3);
  width: 280px;
`;

const PreviewImageContainer = styled.div`
  ${controlBox}
  width: 100%;
  border-radius: var(--radius-xs);
  overflow: hidden;
  margin-bottom: var(--spacing-2);
  position: relative;

  img {
    width: 100%;
    height: auto;
    display: block;
  }
`;

const HintText = styled.p`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--text-muted);
  text-align: center;
  margin: 0;
  letter-spacing: var(--tracking-wide);

  span {
    color: var(--accent-text);
    font-weight: var(--font-medium);
  }
`;

const ResumeDownload: React.FC<ResumeDownloadProps> = ({
  variant = 'outline',
  size = 'lg',
  tooltipPosition = 'top',
  showTooltip = true,
  className,
  onPreviewChange,
}) => {
  const [previewing, setPreviewing] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const onPreviewChangeRef = useRef(onPreviewChange);

  useEffect(() => {
    onPreviewChangeRef.current = onPreviewChange;
  }, [onPreviewChange]);

  useEffect(() => {
    onPreviewChangeRef.current?.(previewing);
  }, [previewing]);

  const setPreview = useCallback((next: boolean) => setPreviewing(next), []);

  useEffect(() => {
    if (!previewing) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewing(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [previewing]);

  return (
    <ResumeButtonWrapper
      ref={wrapperRef}
      className={className}
      onMouseEnter={() => setPreview(true)}
      onMouseLeave={() => setPreview(false)}
      onFocus={() => setPreview(true)}
      onBlur={(e: React.FocusEvent<HTMLDivElement>) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPreview(false);
      }}
    >
      <Button
        as="a"
        href="/RolanLobo_Resume.pdf"
        download="RolanLobo_Resume.pdf"
        $variant={variant}
        $size={size}
        aria-label="Download Resume — Rolan Lobo (PDF)"
      >
        <DownloadSVG /> Download Resume
      </Button>

      <AnimatePresence>
        {showTooltip && previewing && (
          <PreviewTooltip
            $position={tooltipPosition}
            aria-hidden="true"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.16 }}
          >
            <PreviewCard>
              <PreviewImageContainer>
                <img src="/RolanLobo_Resume.avif" alt="" loading="lazy" decoding="async" />
              </PreviewImageContainer>
              <HintText>
                <span>Click</span> to download full resume
              </HintText>
            </PreviewCard>
          </PreviewTooltip>
        )}
      </AnimatePresence>
    </ResumeButtonWrapper>
  );
};

export default ResumeDownload;
