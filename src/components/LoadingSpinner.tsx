import React from 'react';
import styled, { keyframes } from 'styled-components';

const fadeIn = keyframes`
  from { opacity: 0; transform: scale(0.85); }
  to   { opacity: 1; transform: scale(1); }
`;

const overlayFadeIn = keyframes`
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
  animation: ${fadeIn} 0.3s ease both;
`;

const RippleSpinner = styled.div<{ size?: 'sm' | 'md' | 'lg' }>`
  position: relative;
  ${props => {
    const size = props.size || 'md';
    const sizes = {
      sm: '40px',
      md: '60px',
      lg: '80px'
    };
    return `width: ${sizes[size]}; height: ${sizes[size]};`;
  }}
`;

const ripple = keyframes`
  0% {
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    opacity: 1;
  }
  100% {
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
  }
`;

const RippleElement = styled.div<{ $delay: number }>`
  position: absolute;
  border: 2px solid var(--accent-primary);
  border-radius: 50%;
  animation: ${ripple} 1s cubic-bezier(0, 0.2, 0.8, 1) infinite;
  animation-delay: ${props => props.$delay}s;
`;

const LoadingText = styled.p<{ $variant?: 'default' | 'gradient' }>`
  font-size: var(--text-sm);
  font-weight: var(--font-normal);
  color: ${props => props.$variant === 'gradient' ? 'var(--accent-text)' : 'var(--dark-400)'};
  opacity: 0.9;
`;

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  textVariant?: 'default' | 'gradient';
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
      {[0, 0.5].map((delay, index) => (
        <RippleElement key={index} $delay={delay} />
      ))}
    </RippleSpinner>
    {text && <LoadingText $variant={textVariant}>{text}</LoadingText>}
  </LoadingContainer>
);

// Full screen loading overlay
const LoadingOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(7, 8, 9, 0.92);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  animation: ${overlayFadeIn} 0.5s ease both;
`;

interface FullScreenLoadingProps {
  text?: string;
}

export const FullScreenLoading: React.FC<FullScreenLoadingProps> = ({
  text = 'Hang tight…',
}) => {
  return (
    <LoadingOverlay>
      <LoadingSpinner
        size="lg"
        text={text}
        textVariant="gradient"
      />
    </LoadingOverlay>
  );
};

