import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { EMAIL, NAV, SOCIALS } from '../utils/site';
import { ROUTES } from '../utils/routes';

const FooterWrapper = styled.footer`
  background: var(--bg-dark);
  color: var(--text-on-dark);
  padding: var(--spacing-14) 0 var(--spacing-8);
  border-top: 2px solid var(--footer-border);

  @media (max-width: 768px) { padding: var(--spacing-10) 0 var(--spacing-6); }
`;

const Inner = styled.div`
  max-width: var(--content-max);
  margin: 0 auto;
  padding: 0 var(--spacing-4);

  @media (min-width: 640px)  { padding: 0 var(--spacing-6); }
  @media (min-width: 1024px) { padding: 0 var(--spacing-8); }
`;

const TopRow = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--spacing-10);
  margin-bottom: var(--spacing-12);

  @media (max-width: 640px) {
    flex-direction: column;
    gap: var(--spacing-8);
    margin-bottom: var(--spacing-8);
  }
`;

const BrandBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
  flex-shrink: 0;
`;

const BrandName = styled(Link)`
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);

  @media (max-width: 640px) {
    min-height: 44px;
  }
`;

const BrandMark = styled.span`
  width: 7px;
  height: 7px;
  background: var(--accent-primary);
  display: inline-block;
`;

const BrandFullName = styled.span`
  font-family: var(--font-display);
  font-size: var(--text-xl);
  font-weight: var(--font-semibold);
  color: var(--text-on-dark);
  letter-spacing: var(--tracking-tight);
  line-height: 1.1;
`;

const BrandShorthand = styled.span`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--font-normal);
  letter-spacing: var(--tracking-wider);
  line-height: 1;
  color: var(--accent-secondary);
`;

const BrandTagline = styled.p`
  font-size: var(--text-sm);
  color: var(--text-on-dark-muted);
  max-width: 30ch;
  line-height: var(--leading-normal);
  margin-top: var(--spacing-1);
`;

const LinksBlock = styled.div`
  display: flex;
  gap: var(--spacing-16);

  @media (max-width: 640px) {
    width: 100%;
    gap: var(--spacing-10);
    justify-content: flex-start;
  }
`;

const LinkGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-1);
`;

const LinkGroupLabel = styled.span`
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  font-weight: var(--font-medium);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--accent-secondary);
  margin-bottom: var(--spacing-2);
`;

const NavLink = styled(Link)`
  font-size: var(--text-sm);
  color: var(--text-on-dark-muted);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  min-height: 32px;
  padding: 2px 0;
  transition: color var(--transition-fast);

  &:hover { color: var(--text-on-dark); }

  @media (max-width: 640px) {
    min-height: 44px;
  }
`;

const ExternalLink = styled.a`
  font-size: var(--text-sm);
  color: var(--text-on-dark-muted);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  min-height: 32px;
  padding: 2px 0;
  transition: color var(--transition-fast);

  &:hover { color: var(--text-on-dark); }

  @media (max-width: 640px) {
    min-height: 44px;
  }
`;

const BottomRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--spacing-3);
  padding-top: var(--spacing-6);
  border-top: 1px solid var(--footer-divider);

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--spacing-2);
  }
`;

const Copyright = styled.span`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--text-on-dark-muted);
`;

const AvailabilityNote = styled(Link)`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--text-on-dark);
  text-decoration: none;
  transition: color var(--transition-fast);
  display: inline-flex;
  align-items: center;
  min-height: 32px;
  gap: var(--spacing-2);

  &::before {
    content: '';
    display: inline-block;
    width: 6px;
    height: 6px;
    background: var(--accent-primary);
    flex-shrink: 0;
  }

  &:hover { color: var(--accent-secondary); }

  @media (max-width: 640px) {
    min-height: 44px;
  }
`;

const CopyEmailButton = styled.button`
  background: none;
  border: none;
  padding: 2px 0;
  cursor: pointer;
  font-size: var(--text-sm);
  color: var(--text-on-dark-muted);
  text-align: left;
  display: inline-flex;
  align-items: center;
  min-height: 32px;
  transition: color var(--transition-fast);
  font-family: inherit;

  &:hover { color: var(--text-on-dark); }

  @media (max-width: 640px) {
    min-height: 44px;
  }
`;

type CopyState = 'idle' | 'copied' | 'failed';

async function copyText(value: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {
    // Permission denied / insecure context — fall through to the legacy path.
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}

const Footer: React.FC = () => {
  const year = new Date().getFullYear();
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (resetTimer.current) clearTimeout(resetTimer.current);
  }, []);

  const handleCopyEmail = async () => {
    const copied = await copyText(EMAIL);
    setCopyState(copied ? 'copied' : 'failed');

    if (resetTimer.current) clearTimeout(resetTimer.current);
    if (copied) {
      resetTimer.current = setTimeout(() => setCopyState('idle'), 2500);
    }
  };

  const copyLabel = copyState === 'copied' ? 'Copied email' : 'Email';
  const statusMessage =
    copyState === 'copied'
      ? 'Email address copied to clipboard.'
      : copyState === 'failed'
        ? 'Could not copy — use the email link instead.'
        : '';

  return (
    <FooterWrapper>
      <Inner>
        <TopRow>
          <BrandBlock>
            <BrandName to="/">
              <BrandMark aria-hidden="true" />
              <BrandFullName>Rolan Lobo</BrandFullName>
              <BrandShorthand>// RNR</BrandShorthand>
            </BrandName>
            <BrandTagline>
              Software for people who care about their data.
            </BrandTagline>
          </BrandBlock>

          <LinksBlock>
            <LinkGroup>
              <LinkGroupLabel>Navigation</LinkGroupLabel>
              {NAV.map(item => (
                <NavLink key={item.path} to={item.path}>{item.label}</NavLink>
              ))}
            </LinkGroup>

            <LinkGroup>
              <LinkGroupLabel>Connect</LinkGroupLabel>
              {SOCIALS.map(social => (
                <ExternalLink
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.name}
                </ExternalLink>
              ))}
              {copyState === 'failed' ? (
                <ExternalLink href={`mailto:${EMAIL}`} title={EMAIL}>
                  Email
                </ExternalLink>
              ) : (
                <CopyEmailButton
                  onClick={handleCopyEmail}
                  aria-label={copyState === 'copied' ? 'Email address copied' : 'Copy email address to clipboard'}
                  title={EMAIL}
                >
                  {copyLabel}
                </CopyEmailButton>
              )}
              <span role="status" aria-live="polite" className="sr-only">
                {statusMessage}
              </span>
            </LinkGroup>
          </LinksBlock>
        </TopRow>

        <BottomRow>
          <Copyright>© {year} Rolan Lobo. All rights reserved.</Copyright>
          <AvailabilityNote to={ROUTES.CONTACT}>Open to new projects</AvailabilityNote>
        </BottomRow>
      </Inner>
    </FooterWrapper>
  );
};

export default Footer;
