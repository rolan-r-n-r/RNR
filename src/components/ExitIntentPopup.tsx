import React, { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import styled from 'styled-components';
import { m, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { panelBox } from '../styles/surfaces';
import { Button } from './layout/primitives';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { useScrollLock } from '../hooks/useScrollLock';
import { useBackgroundInert } from '../hooks/useBackgroundInert';
import { ROUTES, normalizeRoutePath } from '../utils/routes';

interface ExitIntentPopupProps {
  headline?: string;
  description?: string;
  primaryActionLabel?: string;
  onPrimaryAction?: () => void;
  primaryActionPath?: string;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
  secondaryActionPath?: string;
  activationDelay?: number;
}

const SEEN_KEY = 'hasSeenExitPopup';

function readSeen(): boolean {
  try {
    return sessionStorage.getItem(SEEN_KEY) === 'true';
  } catch {
    return false;
  }
}

function markSeen(): void {
  try {
    sessionStorage.setItem(SEEN_KEY, 'true');
  } catch {
    // Storage blocked (private mode) — the popup simply may appear again.
  }
}

const Overlay = styled(m.div)`
  position: fixed;
  inset: 0;
  z-index: 9999;
  background: var(--scrim);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-5);
`;

const Modal = styled(m.div)`
  ${panelBox};
  border-top: 2px solid var(--accent-primary);
  border-radius: var(--radius-xs);
  width: 100%;
  max-width: 420px;
  position: relative;
  padding: var(--spacing-10) var(--spacing-8) var(--spacing-8);
  text-align: center;
  overflow: hidden;

  > * { position: relative; z-index: 1; }

  @media (max-width: 480px) {
    padding: var(--spacing-8) var(--spacing-6) var(--spacing-6);
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: var(--spacing-3);
  right: var(--spacing-3);
  z-index: 2;
  background: transparent;
  border: 1px solid transparent;
  color: var(--text-muted);
  cursor: pointer;
  width: 44px;
  height: 44px;
  border-radius: var(--radius-xs);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background var(--transition-fast), color var(--transition-fast), border-color var(--transition-fast);

  &:hover {
    background: var(--hover-bg);
    border-color: var(--border-default);
    color: var(--text-primary);
  }

  svg { width: 16px; height: 16px; }
`;

const IconWrapper = styled.div`
  width: 44px;
  height: 44px;
  background: var(--bg-blueprint);
  border-radius: var(--radius-xs);
  border: 1px solid var(--border-default);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto var(--spacing-5);
`;

const Title = styled.h2`
  font-family: var(--font-display);
  font-size: var(--text-2xl);
  font-weight: var(--font-semibold);
  font-stretch: 98%;
  color: var(--text-primary);
  margin-bottom: var(--spacing-2);
  letter-spacing: var(--tracking-tight);
  line-height: 1.2;
`;

const Description = styled.p`
  font-size: var(--text-sm);
  color: var(--text-secondary);
  line-height: var(--leading-relaxed);
  max-width: 34ch;
  margin: 0 auto var(--spacing-6);
`;

const ButtonGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
  width: 100%;
`;

const ModalButton = styled(Button)`
  width: 100%;
`;

const DismissLink = styled.button`
  background: none;
  border: none;
  color: var(--text-muted);
  font-size: var(--text-xs);
  cursor: pointer;
  margin-top: var(--spacing-4);
  min-height: 36px;
  padding: var(--spacing-1) var(--spacing-2);
  display: inline-flex;
  align-items: center;
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: color var(--transition-fast);

  &:hover { color: var(--text-primary); }
`;

const BriefcaseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
    stroke="var(--accent-text)" strokeWidth="1.6"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
    <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
    <path d="M2 12h20" />
  </svg>
);

const ExitIntentPopup: React.FC<ExitIntentPopupProps> = ({
  headline = "Before you go —",
  description = "Grab my resume for a one-page summary of everything I've shipped, or head to the contact page to talk directly.",
  primaryActionLabel = "Download Resume",
  onPrimaryAction,
  primaryActionPath,
  secondaryActionLabel = "Start a Conversation →",
  onSecondaryAction,
  secondaryActionPath = ROUTES.CONTACT,
  activationDelay = 3000,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsActive(true), activationDelay);
    return () => clearTimeout(timer);
  }, [activationDelay]);

  useScrollLock(isVisible);
  useBackgroundInert(isVisible);
  useFocusTrap(isVisible, modalRef, () => setIsVisible(false));

  const handleOpen = useCallback(() => {
    if (!isActive || readSeen()) return;

    if (normalizeRoutePath(pathname) === ROUTES.CONTACT) return;
    if (document.querySelector('[role="dialog"][aria-modal="true"], dialog[open]')) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    setIsVisible(true);
    markSeen();
  }, [isActive, pathname]);

  const handleClose = useCallback(() => setIsVisible(false), []);

  const handlePrimaryClick = useCallback(() => {
    if (onPrimaryAction) {
      onPrimaryAction();
    } else if (primaryActionPath) {
      navigate(primaryActionPath);
    }
    handleClose();
  }, [onPrimaryAction, primaryActionPath, navigate, handleClose]);

  const handleSecondaryClick = useCallback(() => {
    if (onSecondaryAction) {
      onSecondaryAction();
    } else if (secondaryActionPath) {
      navigate(secondaryActionPath);
    }
    handleClose();
  }, [onSecondaryAction, secondaryActionPath, navigate, handleClose]);

  useEffect(() => {
    const onLeave = (e: MouseEvent) => { if (e.clientY <= 0) handleOpen(); };
    if (isActive) document.addEventListener('mouseleave', onLeave);
    return () => document.removeEventListener('mouseleave', onLeave);
  }, [isActive, handleOpen]);

  const dialog = (
    <AnimatePresence>
      {isVisible && (
        <Overlay
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={handleClose}
          role="presentation"
        >
          <Modal
            ref={modalRef}
            tabIndex={-1}
            initial={{ scale: 0.98, opacity: 0, y: 8 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.98, opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="exit-popup-title"
            aria-describedby="exit-popup-desc"
          >
            <CloseButton onClick={handleClose} aria-label="Close">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </CloseButton>

            <IconWrapper aria-hidden="true">
              <BriefcaseIcon />
            </IconWrapper>

            <Title id="exit-popup-title">{headline}</Title>
            <Description id="exit-popup-desc">{description}</Description>

            <ButtonGroup>
              {!onPrimaryAction && !primaryActionPath ? (
                <ModalButton
                  as="a"
                  href="/RolanLobo_Resume.pdf"
                  download="RolanLobo_Resume.pdf"
                  $variant="primary"
                  $size="md"
                  onClick={handleClose}
                  id="exit-popup-primary"
                  aria-label="Download Resume — Rolan Lobo (PDF)"
                >
                  {primaryActionLabel}
                </ModalButton>
              ) : (
                <ModalButton $variant="primary" $size="md" onClick={handlePrimaryClick} id="exit-popup-primary">
                  {primaryActionLabel}
                </ModalButton>
              )}
              <ModalButton $variant="secondary" $size="md" onClick={handleSecondaryClick} id="exit-popup-secondary">
                {secondaryActionLabel}
              </ModalButton>
            </ButtonGroup>

            <DismissLink onClick={handleClose} aria-label="Dismiss this popup">
              No thanks, I'm done browsing
            </DismissLink>
          </Modal>
        </Overlay>
      )}
    </AnimatePresence>
  );

  return createPortal(dialog, document.body);
};

export default ExitIntentPopup;
