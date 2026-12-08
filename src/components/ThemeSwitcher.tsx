import React from 'react';
import styled from 'styled-components';
import { useTheme } from '../styles/theme';

const SwitcherGroup = styled.div`
  display: inline-flex;
  align-items: stretch;
  border: 1px solid var(--border-default);
  border-radius: var(--radius-xs);
  background: var(--bg-secondary);
  overflow: hidden;
  flex-shrink: 0;
  align-self: center;
  height: 36px;

  @media (max-width: 768px) {
    height: 44px;
  }
`;

const OptionButton = styled.button<{ $active: boolean }>`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  width: 34px;
  height: 100%;
  padding: 0;

  @media (max-width: 768px) {
    width: 44px;
  }
  background: ${props => (props.$active ? 'var(--bg-raised)' : 'transparent')};
  color: ${props => (props.$active ? 'var(--text-primary)' : 'var(--text-muted)')};
  border: none;
  cursor: pointer;
  transition: background var(--transition-fast), color var(--transition-fast);

  & + & {
    border-left: 1px solid var(--border-default);
  }

  &:hover:not(:disabled) {
    color: var(--text-primary);
    background: ${props => (props.$active ? 'var(--bg-raised)' : 'var(--hover-bg)')};
  }

  &:focus-visible {
    outline: 2px solid var(--focus-ring);
    outline-offset: -2px;
    z-index: 1;
  }

  ${props => props.$active && `
    &::after {
      content: '';
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      height: 2px;
      background: var(--accent-primary);
    }
  `}

  svg {
    width: 14px;
    height: 14px;
    flex-shrink: 0;
  }
`;

const SunIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
    <circle cx="8" cy="8" r="3" />
    <path d="M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.15 1.15M11.45 11.45l1.15 1.15M12.6 3.4l-1.15 1.15M4.55 11.45 3.4 12.6" />
  </svg>
);

const MoonIcon = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M13.2 9.8A5.4 5.4 0 0 1 6.2 2.8a5.6 5.6 0 1 0 7 7Z" />
  </svg>
);

const ThemeSwitcher: React.FC = () => {
  const { theme, setTheme } = useTheme();

  return (
    <SwitcherGroup role="group" aria-label="Color theme">
      <OptionButton
        type="button"
        onClick={() => setTheme('light')}
        $active={theme === 'light'}
        aria-pressed={theme === 'light'}
        aria-label="Light theme"
        title="Light theme"
        data-theme-option="light"
      >
        <SunIcon />
      </OptionButton>
      <OptionButton
        type="button"
        onClick={() => setTheme('dark')}
        $active={theme === 'dark'}
        aria-pressed={theme === 'dark'}
        aria-label="Midnight dark theme"
        title="Midnight dark theme"
        data-theme-option="dark"
      >
        <MoonIcon />
      </OptionButton>
    </SwitcherGroup>
  );
};

export default ThemeSwitcher;
