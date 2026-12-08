import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { m } from 'framer-motion';
import { Button } from '../components/layout/primitives';
import SEO from '../components/SEO';
import { ROUTES } from '../utils/routes';

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 74vh;
  text-align: center;
  padding: calc(var(--nav-height) + var(--spacing-12)) var(--spacing-5) var(--spacing-16);
`;

const ErrBadge = styled(m.span)`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
  padding: 4px 10px;
  border: 1px solid var(--border-default);
  background: var(--surface-bg);
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--accent-text);
  margin-bottom: var(--spacing-4);

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    background: var(--accent-primary);
  }
`;

const Code = styled(m.span)`
  font-family: var(--font-display);
  font-size: clamp(5rem, 18vw, 9rem);
  font-weight: var(--font-semibold);
  font-stretch: 108%;
  line-height: 0.95;
  color: var(--text-primary);
  letter-spacing: var(--tracking-tighter);
`;

const Title = styled(m.h1)`
  font-family: var(--font-display);
  font-size: clamp(1.6rem, 3.5vw, 2.25rem);
  font-weight: var(--font-semibold);
  font-stretch: 98%;
  color: var(--text-primary);
  margin: var(--spacing-4) 0 var(--spacing-3);
`;

const Sub = styled(m.p)`
  color: var(--text-secondary);
  font-size: var(--text-base);
  max-width: 44ch;
  margin-bottom: var(--spacing-8);
`;

const Actions = styled(m.div)`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--spacing-3);
`;

const NotFound: React.FC = () => (
  <>
    <SEO
      title="404 — Page Not Found | Rolan Lobo"
      description="The page you're looking for doesn't exist. But hey — my homepage does."
      noIndex={true}
    />
    <Wrapper>
      <ErrBadge
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        ERR // ROUTE UNRESOLVED
      </ErrBadge>
      <Code
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.35 }}
      >
        404
      </Code>
      <Title
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.08 }}
      >
        Looks like you took a wrong turn
      </Title>
      <Sub
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.14 }}
      >
        Even the best explorers get lost. Let me help you find your way back.
      </Sub>
      <Actions
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <Button as={Link} to={ROUTES.HOME} $variant="primary" $size="md">
          ← Back Home
        </Button>
        <Button as={Link} to={ROUTES.PROJECTS} $variant="secondary" $size="md">
          View Work
        </Button>
        <Button as={Link} to={ROUTES.CONTACT} $variant="outline" $size="md">
          Contact
        </Button>
      </Actions>
    </Wrapper>
  </>
);

export default NotFound;
