import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { m, AnimatePresence } from 'framer-motion';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { useScrollLock } from '../hooks/useScrollLock';
import { useBackgroundInert } from '../hooks/useBackgroundInert';
import { NAV } from '../utils/site';
import { normalizeRoutePath } from '../utils/routes';
import ThemeSwitcher from './ThemeSwitcher';

const HeaderShell = styled.header<{ $scrolled: boolean }>`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1200;
  background: ${props => (props.$scrolled ? 'var(--nav-scrolled-bg)' : 'var(--nav-bg)')};
  border-bottom: 1px solid var(--border-default);
  transition: background var(--transition-fast);
`;

const HeaderInner = styled.nav`
  max-width: var(--content-max);
  margin: 0 auto;
  padding: 0 var(--spacing-4);
  height: var(--nav-height);
  display: flex;
  align-items: stretch;
  justify-content: space-between;
  gap: var(--spacing-4);

  @media (min-width: 640px)  { padding: 0 var(--spacing-6); }
  @media (min-width: 1024px) { padding: 0 var(--spacing-8); }
`;

const BrandZone = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-4);
  min-width: 0;
`;

const Logo = styled(Link)`
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: var(--font-bold);
  font-stretch: 106%;
  letter-spacing: -0.02em;
  color: var(--text-primary);
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
  min-height: 44px;
  flex-shrink: 0;
  z-index: 10;

  &:hover { color: var(--text-primary); }
`;

const LogoMark = styled.span`
  width: 7px;
  height: 7px;
  background: var(--accent-primary);
  display: inline-block;
  flex-shrink: 0;
`;

const BrandMeta = styled.span`
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--text-muted);
  padding-left: var(--spacing-4);
  border-left: 1px solid var(--border-default);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  @media (max-width: 1080px) {
    display: none;
  }
`;

const NavLinks = styled.div`
  display: flex;
  align-items: stretch;
  gap: var(--spacing-1);

  @media (max-width: 768px) {
    display: none;
  }
`;

const HeaderControls = styled.div`
  display: flex;
  align-items: stretch;
  gap: var(--spacing-4);
  flex-shrink: 0;

  @media (max-width: 768px) {
    gap: var(--spacing-2);
    align-items: center;
  }
`;

const NavItemWrap = styled.div`
  position: relative;
  display: flex;
  align-items: stretch;
`;

const NavItem = styled(Link)<{ $active: boolean }>`
  position: relative;
  padding: 0 var(--spacing-3);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: ${props => (props.$active ? 'var(--font-medium)' : 'var(--font-normal)')};
  color: ${props => (props.$active ? 'var(--text-primary)' : 'var(--text-secondary)')};
  text-decoration: none;
  transition: color var(--transition-fast), background var(--transition-fast);
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;

  &:hover {
    color: var(--text-primary);
    background: var(--hover-bg);
  }
`;

const NavIndex = styled.span<{ $active: boolean }>`
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: var(--tracking-wide);
  color: ${props => (props.$active ? 'var(--accent-text)' : 'var(--text-muted)')};
`;

const ActiveBar = styled(m.span)`
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  background: var(--accent-primary);
`;

const MobileToggle = styled.button`
  display: none;
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--radius-xs);
  color: var(--text-primary);
  padding: var(--spacing-2);
  min-width: 44px;
  min-height: 44px;
  align-self: center;
  cursor: pointer;
  z-index: 20;
  align-items: center;
  justify-content: center;
  transition: border-color var(--transition-fast), background var(--transition-fast);

  &:hover {
    background: var(--bg-raised);
    border-color: var(--border-default);
  }

  @media (max-width: 768px) {
    display: inline-flex;
  }
`;

const MobileMenu = styled(m.div)`
  position: fixed;
  inset: 0;
  background: var(--bg-base);
  z-index: 1100;
  padding: calc(var(--nav-height) + var(--spacing-8)) var(--spacing-5) var(--spacing-8);
  display: flex;
  flex-direction: column;
  overflow-y: auto;
`;

const MobileLink = styled(Link)<{ $active: boolean }>`
  font-family: var(--font-display);
  font-size: var(--text-3xl);
  font-weight: var(--font-semibold);
  letter-spacing: var(--tracking-tight);
  color: ${props => (props.$active ? 'var(--text-primary)' : 'var(--text-secondary)')};
  text-decoration: none;
  padding: var(--spacing-4) 0;
  border-bottom: 1px solid var(--border-default);
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  min-height: 60px;
  transition: color var(--transition-fast);

  &:hover,
  &:active {
    color: var(--accent-text);
  }
`;

const MobileLinkLeft = styled.span`
  display: inline-flex;
  align-items: baseline;
  gap: var(--spacing-4);
`;

const MobileLinkIndex = styled.span<{ $active: boolean }>`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: ${props => (props.$active ? 'var(--accent-text)' : 'var(--text-muted)')};
  letter-spacing: var(--tracking-wide);
`;

const MobileActiveSquare = styled.span`
  width: 8px;
  height: 8px;
  background: var(--accent-primary);
  flex-shrink: 0;
`;

const MobileFooter = styled(m.div)`
  margin-top: auto;
  padding-top: var(--spacing-6);
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--text-muted);
`;

const MenuIcon = ({ open }: { open: boolean }) => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="square"
    aria-hidden="true"
  >
    {open ? (
      <>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </>
    ) : (
      <>
        <line x1="3" y1="6" x2="21" y2="6" />
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="3" y1="18" x2="21" y2="18" />
      </>
    )}
  </svg>
);

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);

  useFocusTrap(mobileMenuOpen, menuRef, () => setMobileMenuOpen(false));
  useScrollLock(mobileMenuOpen);
  useBackgroundInert(mobileMenuOpen, '#main-content, footer');

  useEffect(() => {
    let frame = 0;

    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setScrolled(window.scrollY > 12));
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
    };
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const currentPath = normalizeRoutePath(location.pathname);
  const isRouteActive = (path: string) =>
    path === '/' ? currentPath === '/' : currentPath === path || currentPath.startsWith(path);

  const menu = (
    <AnimatePresence>
      {mobileMenuOpen && (
        <MobileMenu
          ref={menuRef}
          tabIndex={-1}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
        >
          {NAV.map((item, index) => {
            const isActive = isRouteActive(item.path);
            return (
              <m.div
                key={item.path}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.16, delay: index * 0.03 }}
              >
                <MobileLink
                  to={item.path}
                  $active={isActive}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <MobileLinkLeft>
                    <MobileLinkIndex $active={isActive} aria-hidden="true">
                      0{index + 1}
                    </MobileLinkIndex>
                    <span>{item.label}</span>
                  </MobileLinkLeft>
                  {isActive && <MobileActiveSquare aria-hidden="true" />}
                </MobileLink>
              </m.div>
            );
          })}

          <MobileFooter
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.18 }}
          >
            <span>RNR // SYS.ENG</span>
            <span>© {new Date().getFullYear()} Rolan Lobo</span>
          </MobileFooter>
        </MobileMenu>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <HeaderShell $scrolled={scrolled}>
        <HeaderInner aria-label="Primary">
          <BrandZone>
            <Logo to="/" onClick={() => setMobileMenuOpen(false)}>
              <LogoMark aria-hidden="true" />
              <span>RNR</span>
            </Logo>
            <BrandMeta>Rolan Lobo · Full-Stack, Systems &amp; Security</BrandMeta>
          </BrandZone>

          <HeaderControls>
            <NavLinks>
              {NAV.map((item, index) => {
                const isActive = isRouteActive(item.path);
                return (
                  <NavItemWrap key={item.path}>
                    <NavItem
                      to={item.path}
                      $active={isActive}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      <NavIndex $active={isActive} aria-hidden="true">0{index + 1}</NavIndex>
                      <span>{item.label}</span>
                      {isActive && (
                        <ActiveBar
                          layoutId="nav-active-bar"
                          transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                        />
                      )}
                    </NavItem>
                  </NavItemWrap>
                );
              })}
            </NavLinks>

            <ThemeSwitcher />

            <MobileToggle
              type="button"
              onClick={() => setMobileMenuOpen(open => !open)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
            >
              <MenuIcon open={mobileMenuOpen} />
            </MobileToggle>
          </HeaderControls>
        </HeaderInner>
      </HeaderShell>

      {createPortal(menu, document.body)}
    </>
  );
};

export default Navbar;
