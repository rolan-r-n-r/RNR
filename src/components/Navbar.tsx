import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import { m, AnimatePresence } from 'framer-motion';
import { glassPanel } from '../styles/surfaces';
import { useFocusTrap } from '../hooks/useFocusTrap';
import { useScrollLock } from '../hooks/useScrollLock';
import { useBackgroundInert } from '../hooks/useBackgroundInert';
import { NAV } from '../utils/site';
import { normalizeRoutePath } from '../utils/routes';

const FixedContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  /* Raised above MobileMenu (1100) so the toggle child stays tappable over the open menu. */
  z-index: 1200;
  padding: var(--spacing-4);
  pointer-events: none;
  display: flex;
  justify-content: center;

  @media (max-width: 768px) {
    padding: 0;
  }
`;

const NavbarIsland = styled(m.nav)<{ $scrolled: boolean }>`
  ${glassPanel}
  pointer-events: auto;
  width: 100%;
  max-width: 1200px;
  padding: var(--spacing-3) var(--spacing-6);
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);

  @media (min-width: 769px) {
    margin-top: ${props => props.$scrolled ? 'var(--spacing-2)' : 'var(--spacing-4)'};
    background: ${props => props.$scrolled ? 'var(--panel-bg-hover)' : 'var(--panel-bg)'};
    min-width: 600px;
  }

  @media (max-width: 768px) {
    border-radius: 0;
    border-top: none;
    border-left: none;
    border-right: none;
    padding: var(--spacing-3) var(--spacing-4);
  }
`;

const Logo = styled(Link)`
  font-size: var(--text-lg);
  font-weight: var(--font-extrabold);
  color: var(--dark-100);
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  z-index: 10;
  position: relative;

  span {
    color: var(--dark-50);
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: var(--spacing-1);
  position: relative;
  background: var(--hairline-faint);
  padding: var(--spacing-1);
  border-radius: var(--radius-lg);
  border: 1px solid var(--divider);

  @media (max-width: 768px) {
    display: none;
  }
`;

const NavItem = styled(Link)<{ $active: boolean }>`
  position: relative;
  padding: var(--spacing-2) var(--spacing-4);
  min-height: 40px;
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: ${props => props.$active ? 'var(--accent-text)' : 'var(--dark-400)'};
  text-decoration: none;
  transition: color 0.3s ease;
  z-index: 1;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    color: var(--dark-100);
  }
`;

const ActivePill = styled(m.div)`
  position: absolute;
  inset: 0;
  border-radius: var(--radius-md);
  background: var(--hairline-strong);
  z-index: -1;
`;

const MobileToggle = styled.button`
  display: none;
  background: none;
  border: none;
  color: var(--dark-100);
  padding: var(--spacing-2);
  min-width: 44px;
  min-height: 44px;
  cursor: pointer;
  z-index: 20;
  font-size: var(--text-2xl);
  align-items: center;
  justify-content: center;

  @media (max-width: 768px) {
    display: inline-flex;
  }
`;

const MobileMenu = styled(m.div)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: var(--dark-950);
  /* Sits above page content but just below the nav island (z:1200) so the
     logo + toggle stay visible/tappable over the open menu. */
  z-index: 1100;
  /* Top pad clears the fixed nav island so the first link isn't hidden. */
  padding: var(--spacing-20) var(--spacing-6) var(--spacing-6);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
`;

const MobileLink = styled(Link)`
  font-size: var(--text-2xl);
  font-weight: var(--font-bold);
  color: var(--dark-200);
  text-decoration: none;
  padding: var(--spacing-4);
  border-bottom: 1px solid var(--divider);
  display: flex;
  justify-content: space-between;
  align-items: center;

  &:active {
    color: var(--accent-primary);
    background: var(--hairline-faint);
  }
`;

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const menuRef = useRef<HTMLDivElement>(null);

  // Trap focus in the open mobile menu, close on Escape, restore focus to toggle.
  useFocusTrap(mobileMenuOpen, menuRef, () => setMobileMenuOpen(false));
  useScrollLock(mobileMenuOpen);

  // The menu is portaled out of #root, so only the page content behind it is inert.
  useBackgroundInert(mobileMenuOpen, '#main-content, footer');

  useEffect(() => {
    let frame = 0;

    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setScrolled(window.scrollY > 20));
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
    };
  }, []);

  // Close the menu when navigation completes.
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
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        >
          {NAV.map((item, index) => {
            const isActive = isRouteActive(item.path);
            return (
              <m.div
                key={item.path}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <MobileLink
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {item.label}
                  {isActive && (
                    <m.span
                      layoutId="mobile-dot"
                      style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-primary)' }}
                    />
                  )}
                </MobileLink>
              </m.div>
            );
          })}

          <m.div
            style={{ marginTop: 'auto', textAlign: 'center', color: 'var(--dark-500)', fontSize: '0.85rem' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            © {new Date().getFullYear()} Rolan Lobo
          </m.div>
        </MobileMenu>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <FixedContainer>
        <NavbarIsland
          $scrolled={scrolled}
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <Logo to="/" onClick={() => setMobileMenuOpen(false)}>
            <span>RNR</span>
          </Logo>

          <NavLinks>
            {NAV.map((item) => {
              const isActive = isRouteActive(item.path);
              return (
                <div key={item.path} style={{ position: 'relative' }}>
                  <NavItem
                    to={item.path}
                    $active={isActive}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {item.label}
                    {isActive && (
                      <ActivePill
                        layoutId="nav-pill"
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        style={{ inset: 0 }}
                      />
                    )}
                  </NavItem>
                </div>
              );
            })}
          </NavLinks>

          <MobileToggle
            onClick={() => setMobileMenuOpen(open => !open)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </MobileToggle>
        </NavbarIsland>
      </FixedContainer>

      {createPortal(menu, document.body)}
    </>
  );
};

export default Navbar;
