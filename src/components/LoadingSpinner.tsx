import React from 'react';
import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from { opacity: 0; }
  to   { opacity: 1; }
`;

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-4);
  padding: var(--spacing-8);
  animation: ${fadeIn} 0.25s ease both;
`;

const RippleSpinner = styled.div<{ size?: 'sm' | 'md' | 'lg' }>`
  position: relative;
  ${props => {
    const size = props.size || 'md';
    const sizes = {
      sm: '36px',
      md: '52px',
      lg: '64px'
    };
    return `width: ${sizes[size]}; height: ${sizes[size]};`;
  }}
`;

const ripple = keyframes`
  0% {
    transform: scale(0);
    opacity: 1;
  }
  100% {
    transform: scale(1);
    opacity: 0;
  }
`;

const RippleElement = styled.div<{ $delay: number }>`
  position: absolute;
  inset: 0;
  transform: scale(0);
  opacity: 0;
  transform-origin: center;
  will-change: transform, opacity;
  border: 1.5px solid var(--accent-primary);
  border-radius: var(--radius-xs);
  animation: ${ripple} 1.1s cubic-bezier(0, 0.2, 0.8, 1) infinite;
  animation-delay: ${props => props.$delay}s;
`;

const LoadingText = styled.p<{ $variant?: 'default' | 'accent' }>`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--font-normal);
  letter-spacing: var(--tracking-wider);
  text-transform: uppercase;
  color: ${props => (props.$variant === 'accent' ? 'var(--accent-text)' : 'var(--text-muted)')};
`;

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  textVariant?: 'default' | 'accent';
  className?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  text = 'Loading...',
  textVariant = 'default',
  className
}) => (
  <LoadingContainer className={className}>
    <RippleSpinner size={size}>
      {[0, 0.55].map((delay, index) => (
        <RippleElement key={index} $delay={delay} />
      ))}
    </RippleSpinner>
    {text && <LoadingText $variant={textVariant}>{text}</LoadingText>}
  </LoadingContainer>
);

const LoadingOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: var(--bg-base);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  animation: ${fadeIn} 0.3s ease both;
`;

interface FullScreenLoadingProps {
  text?: string;
}

export const FullScreenLoading: React.FC<FullScreenLoadingProps> = ({
  text = 'Loading…',
}) => {
  return (
    <LoadingOverlay>
      <LoadingSpinner
        size="lg"
        text={text}
        textVariant="accent"
      />
    </LoadingOverlay>
  );
};
