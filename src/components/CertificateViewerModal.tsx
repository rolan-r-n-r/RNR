import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import {
  isApprovedCertificateAsset,
  isSafeVerificationUrl,
  type Certificate,
} from '../data/certificates';
import { IssuerLogo } from './IssuerLogo';
import { ExternalSVG } from './icons';
import { panelBox, controlBox, controlBoxHover } from '../styles/surfaces';

interface CertificateViewerModalProps {
  certificate: Certificate | null;
  onClose: () => void;
}

const NativeDialog = styled.dialog<{ $zoomed: boolean }>`
  ${panelBox}
  border-top: 2px solid var(--accent-primary);
  border-radius: var(--radius-xs);
  color: var(--text-primary);
  width: ${props =>
    props.$zoomed
      ? 'min(1320px, calc(100vw - 2rem))'
      : 'min(960px, calc(100vw - 2rem))'};
  max-width: calc(100vw - 2rem);
  max-height: calc(100dvh - 2rem);
  margin: auto;
  padding: 0;
  flex-direction: column;
  overflow: hidden;

  &[open] {
    display: flex;
  }

  /* Contain scroll gestures inside the modal so the page behind never scrolls */
  &:modal {
    overscroll-behavior: contain;
  }

  &::backdrop {
    background: var(--scrim);
    overflow: hidden;
    overscroll-behavior: contain;
  }

  @media (max-width: 640px) {
    width: calc(100vw - 1rem);
    max-width: calc(100vw - 1rem);
    max-height: calc(100dvh - 1rem);
  }
`;

const ModalHeader = styled.header`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--spacing-4);
  padding: var(--spacing-5) var(--spacing-6);
  border-bottom: 1px solid var(--border-default);
  background: var(--surface-bg);
  flex-shrink: 0;

  @media (max-width: 640px) {
    padding: var(--spacing-4);
    gap: var(--spacing-3);
  }
`;

const HeaderMetaGroup = styled.div`
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
`;

const IssuerLine = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--spacing-2);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--text-muted);

  @media (max-width: 640px) {
    gap: var(--spacing-1) var(--spacing-2);
  }
`;

const MetaSeparator = styled.span`
  @media (max-width: 640px) {
    display: none;
  }
`;

const IssuerEmblem = styled.span`
  width: 26px;
  height: 26px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--border-default);
  background: var(--bg-secondary);
  color: var(--text-primary);
  border-radius: var(--radius-xs);
  flex-shrink: 0;
`;

const IssuerName = styled.span`
  color: var(--text-primary);
  font-weight: var(--font-medium);
`;

const TypeChip = styled.span`
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  letter-spacing: var(--tracking-wider);
  text-transform: uppercase;
  color: var(--accent-text);
  padding: 2px 7px;
  border: 1px solid var(--accent-border);
  background: var(--accent-subtle);
  border-radius: var(--radius-xs);
`;

const ModalTitle = styled.h2`
  font-family: var(--font-display);
  font-size: clamp(1.15rem, 1rem + 0.7vw, 1.55rem);
  font-weight: var(--font-semibold);
  font-stretch: 98%;
  letter-spacing: var(--tracking-tight);
  line-height: 1.2;
  color: var(--text-primary);
`;

const HeaderControls = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  flex-shrink: 0;
`;

const ControlButton = styled.button<{ $active?: boolean }>`
  ${controlBox}
  ${controlBoxHover}
  min-height: 44px;
  min-width: 44px;
  padding: 0 var(--spacing-3);
  border-radius: var(--radius-xs);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  letter-spacing: var(--tracking-wide);
  text-transform: uppercase;
  color: ${props => (props.$active ? 'var(--accent-text)' : 'var(--text-primary)')};
  border-color: ${props => (props.$active ? 'var(--accent-primary)' : 'var(--control-border)')};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`;

const CloseButton = styled.button`
  ${controlBox}
  ${controlBoxHover}
  width: 44px;
  height: 44px;
  border-radius: var(--radius-xs);
  color: var(--text-primary);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  svg {
    width: 18px;
    height: 18px;
  }
`;

const DocumentViewport = styled.div`
  flex: 1 1 auto;
  overflow: auto;
  overscroll-behavior: contain;
  background: var(--bg-secondary);
  min-height: 220px;
  scrollbar-width: thin;
  scrollbar-color: var(--border-strong) transparent;
`;

const DocumentCanvas = styled.div<{ $zoomed: boolean }>`
  min-width: 100%;
  min-height: 100%;
  width: ${props => (props.$zoomed ? 'max-content' : '100%')};
  padding: var(--spacing-5);
  display: flex;
  align-items: ${props => (props.$zoomed ? 'flex-start' : 'center')};
  justify-content: center;
  box-sizing: border-box;

  @media (max-width: 640px) {
    padding: var(--spacing-3);
  }
`;

const DocumentPlate = styled.button<{ $zoomed: boolean }>`
  display: block;
  appearance: none;
  background: var(--media-plate-bg);
  border: 1px solid var(--border-default);
  border-radius: var(--radius-xs);
  padding: var(--spacing-2);
  max-width: ${props => (props.$zoomed ? 'none' : '100%')};
  cursor: ${props => (props.$zoomed ? 'zoom-out' : 'zoom-in')};

  &:focus-visible {
    outline: 2px solid var(--focus-ring);
    outline-offset: 2px;
  }

  img {
    display: block;
    width: ${props => (props.$zoomed ? 'clamp(900px, 118vw, 1260px)' : 'auto')};
    max-width: ${props => (props.$zoomed ? 'none' : '100%')};
    max-height: ${props => (props.$zoomed ? 'none' : 'max(180px, calc(100dvh - 280px))')};
    height: auto;
    object-fit: contain;
  }
`;

const ModalFooter = styled.footer`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--spacing-4);
  padding: var(--spacing-4) var(--spacing-6);
  border-top: 1px solid var(--border-default);
  background: var(--surface-bg);
  flex-shrink: 0;

  @media (max-width: 640px) {
    padding: var(--spacing-4);
    flex-direction: column;
    align-items: stretch;
  }
`;

const FooterSummary = styled.p`
  font-size: var(--text-xs);
  color: var(--text-secondary);
  line-height: var(--leading-normal);
  max-width: 58ch;
`;

const FooterActions = styled.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--spacing-3);
  flex-shrink: 0;

  @media (max-width: 640px) {
    width: 100%;

    a {
      flex: 1 1 auto;
      justify-content: center;
    }
  }
`;

const ImageFallback = styled.div`
  padding: var(--spacing-8);
  text-align: center;
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--text-muted);
  border: 1px dashed var(--border-default);
  background: var(--surface-bg);
  border-radius: var(--radius-xs);
`;

const FooterLink = styled.a<{ $primary?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 44px;
  padding: 0 var(--spacing-4);
  border-radius: var(--radius-xs);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  letter-spacing: var(--tracking-wide);
  text-transform: uppercase;
  text-decoration: none;
  border: 1px solid ${props => (props.$primary ? 'var(--cta-primary-bg)' : 'var(--border-strong)')};
  background: ${props => (props.$primary ? 'var(--cta-primary-bg)' : 'transparent')};
  color: ${props => (props.$primary ? 'var(--cta-primary-fg)' : 'var(--text-primary)')};
  transition: background var(--transition-fast), border-color var(--transition-fast), color var(--transition-fast);

  &:hover {
    background: ${props => (props.$primary ? 'var(--cta-primary-hover)' : 'var(--accent-subtle)')};
    border-color: ${props => (props.$primary ? 'var(--cta-primary-hover)' : 'var(--accent-primary)')};
    color: ${props => (props.$primary ? 'var(--cta-primary-fg)' : 'var(--accent-text)')};
  }

  svg {
    width: 14px;
    height: 14px;
  }
`;

const CertificateViewerModal: React.FC<CertificateViewerModalProps> = ({
  certificate,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  const [zoomed, setZoomed] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const frame = requestAnimationFrame(() => {
      if (zoomed) {
        viewport.scrollLeft = Math.max(0, (viewport.scrollWidth - viewport.clientWidth) / 2);
        viewport.scrollTop = 0;
      } else {
        viewport.scrollLeft = 0;
        viewport.scrollTop = 0;
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [zoomed]);

  useEffect(() => {
    setZoomed(false);
    setImageError(false);
    const dialog = dialogRef.current;
    if (!dialog) return;

    let focusFrame = 0;
    if (certificate) {
      if (!dialog.open) {
        dialog.showModal();
        focusFrame = requestAnimationFrame(() => closeButtonRef.current?.focus());
      }
    } else if (dialog.open) {
      dialog.close();
    }

    return () => {
      if (focusFrame) cancelAnimationFrame(focusFrame);
    };
  }, [certificate]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      onCloseRef.current();
    };

    dialog.addEventListener('close', handleClose);

    // Fallback for browsers without native <dialog closedby="any"> support
    let pressedOutside = false;
    const isOutsideDialog = (e: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom
      );
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (!dialog.open || e.button !== 0) return;
      pressedOutside = isOutsideDialog(e);
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!dialog.open || e.button !== 0) return;
      if (pressedOutside && isOutsideDialog(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    const handlePointerCancel = () => {
      pressedOutside = false;
    };

    const needsLightDismissFallback =
      typeof HTMLDialogElement !== 'undefined' &&
      !('closedBy' in HTMLDialogElement.prototype);

    if (needsLightDismissFallback) {
      dialog.addEventListener('pointerdown', handlePointerDown);
      dialog.addEventListener('pointerup', handlePointerUp);
      dialog.addEventListener('pointercancel', handlePointerCancel);
    }

    return () => {
      dialog.removeEventListener('close', handleClose);
      if (needsLightDismissFallback) {
        dialog.removeEventListener('pointerdown', handlePointerDown);
        dialog.removeEventListener('pointerup', handlePointerUp);
        dialog.removeEventListener('pointercancel', handlePointerCancel);
      }
    };
  }, []);

  const approvedPreview =
    certificate && isApprovedCertificateAsset(certificate.previewUrl)
      ? certificate.previewUrl
      : null;
  const canZoom = Boolean(approvedPreview && !imageError);
  const effectiveZoom = zoomed && canZoom;
  const safeVerifyUrl =
    certificate && isSafeVerificationUrl(certificate.verificationUrl)
      ? certificate.verificationUrl
      : null;

  return (
    <NativeDialog
      ref={dialogRef}
      $zoomed={effectiveZoom}
      aria-labelledby={certificate ? 'cert-viewer-title' : undefined}
      aria-describedby={certificate ? 'cert-viewer-desc' : undefined}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      {certificate && (
        <>
          <ModalHeader>
            <HeaderMetaGroup>
              <IssuerLine>
                <IssuerEmblem aria-hidden="true">
                  <IssuerLogo issuer={certificate.issuerKey} size={15} />
                </IssuerEmblem>
                <IssuerName>{certificate.issuer}</IssuerName>
                {certificate.issuerNote && (
                  <>
                    <MetaSeparator aria-hidden="true">·</MetaSeparator>
                    <span>{certificate.issuerNote}</span>
                  </>
                )}
                <TypeChip>{certificate.achievementType}</TypeChip>
                {certificate.date && (
                  <>
                    <MetaSeparator aria-hidden="true">·</MetaSeparator>
                    <span>{certificate.date}</span>
                  </>
                )}
              </IssuerLine>
              <ModalTitle id="cert-viewer-title">{certificate.title}</ModalTitle>
            </HeaderMetaGroup>

            <HeaderControls>
              <ControlButton
                type="button"
                $active={effectiveZoom}
                disabled={!canZoom}
                onClick={() => setZoomed(prev => !prev)}
                aria-pressed={effectiveZoom}
                aria-label={effectiveZoom ? 'Fit certificate to screen' : 'Zoom in on certificate'}
              >
                {effectiveZoom ? 'Fit' : 'Zoom'}
              </ControlButton>
              <CloseButton
                ref={closeButtonRef}
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close certificate viewer"
                autoFocus
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="square"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </CloseButton>
            </HeaderControls>
          </ModalHeader>

          <DocumentViewport ref={viewportRef}>
            <DocumentCanvas $zoomed={effectiveZoom}>
              {approvedPreview && !imageError ? (
                <DocumentPlate
                  type="button"
                  $zoomed={effectiveZoom}
                  onClick={() => setZoomed(prev => !prev)}
                  aria-label={effectiveZoom ? 'Fit certificate to screen' : 'Zoom in on certificate'}
                >
                  <img
                    src={approvedPreview}
                    alt={`${certificate.issuer} — ${certificate.title} certificate`}
                    width={certificate.width}
                    height={certificate.height}
                    decoding="async"
                    onError={() => {
                      setImageError(true);
                      setZoomed(false);
                    }}
                  />
                </DocumentPlate>
              ) : (
                <ImageFallback role="status">
                  Certificate preview unavailable.
                </ImageFallback>
              )}
            </DocumentCanvas>
          </DocumentViewport>

          <ModalFooter>
            <FooterSummary id="cert-viewer-desc">{certificate.description}</FooterSummary>

            {safeVerifyUrl && (
              <FooterActions>
                <FooterLink
                  $primary
                  href={safeVerifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Verify ${certificate.title} credential externally`}
                >
                  Verify Credential <ExternalSVG size={14} />
                </FooterLink>
              </FooterActions>
            )}
          </ModalFooter>
        </>
      )}
    </NativeDialog>
  );
};

export default CertificateViewerModal;
