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
  min-height: 70vh;
  text-align: center;
  padding: 60px 20px;
`;

const Code = styled(m.span)`
  font-size: clamp(6rem, 20vw, 10rem);
  font-weight: var(--font-extrabold);
  line-height: 1;
  color: var(--dark-800);
  letter-spacing: -0.05em;
`;

const Title = styled(m.h1)`
  font-size: clamp(1.25rem, 4vw, 1.75rem);
  color: var(--dark-200);
  margin: var(--spacing-4) 0 var(--spacing-3);
`;

const Sub = styled(m.p)`
  color: var(--dark-400);
  font-size: var(--text-base);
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
      <Code
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        404
      </Code>
      <Title
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        Looks like you took a wrong turn
      </Title>
      <Sub
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        Even the best explorers get lost. Let me help you find your way back.
      </Sub>
      <Actions
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Button as={Link} to={ROUTES.HOME} $variant="primary" $size="md">
          ← Back Home
        </Button>
        <Button as={Link} to={ROUTES.PROJECTS} $variant="outline" $size="md">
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
