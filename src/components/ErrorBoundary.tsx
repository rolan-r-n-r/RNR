import React, { Component, ReactNode } from 'react';
import styled from 'styled-components';
import { glassSurface } from '../styles/surfaces';
import { Button } from './layout/primitives';
import { ShieldSVG } from './icons';

interface Props {
    children: ReactNode;
    /** Optional custom fallback UI rendered instead of the full-screen overlay. */
    fallback?: ReactNode;
}

interface State {
    hasError: boolean;
    error: Error | null;
    errorInfo: React.ErrorInfo | null;
}

const ErrorFallback = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: var(--spacing-8);
  background: var(--bg-base);
  color: var(--dark-100);
  text-align: center;
`;

const ErrorContainer = styled.div`
  ${glassSurface};
  border-radius: var(--radius-2xl);
  max-width: 600px;
  padding: var(--spacing-12);
`;

const ErrorIcon = styled.div`
  font-size: 4rem;
  margin-bottom: var(--spacing-6);
  animation: shake 0.5s ease-in-out;

  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-10px); }
    75% { transform: translateX(10px); }
  }
`;

const ErrorTitle = styled.h1`
  font-size: var(--text-3xl);
  margin-bottom: var(--spacing-4);
  color: var(--dark-50);
`;

const ErrorMessage = styled.p`
  font-size: var(--text-lg);
  margin-bottom: var(--spacing-8);
  color: var(--dark-400);
  line-height: var(--leading-relaxed);
`;

const PageErrorWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  padding: var(--spacing-8);
  text-align: center;
  color: var(--dark-400);

  h2 {
    font-size: var(--text-2xl);
    margin-bottom: var(--spacing-3);
    color: var(--dark-50);
  }
`;

const PageErrorAction = styled(Button)`
  margin-top: var(--spacing-5);
`;

/* Inline fallback used by route-level boundaries so a single page can fail
   without taking the whole shell down. */
export function PageError({ message }: { message: string }) {
    return (
        <PageErrorWrapper role="alert">
            <h2>{message}</h2>
            <p>Please try refreshing the page.</p>
            <PageErrorAction $variant="outline" $size="md" onClick={() => window.location.reload()}>
              Reload
            </PageErrorAction>
        </PageErrorWrapper>
    );
}

const ErrorDetails = styled.details`
  margin-top: var(--spacing-8);
  text-align: left;
  background: var(--dark-900);
  border: 1px solid var(--hairline);
  padding: var(--spacing-4);
  border-radius: var(--radius-md);
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  color: var(--dark-300);
  max-height: 200px;
  overflow-y: auto;

  summary {
    cursor: pointer;
    font-weight: var(--font-semibold);
    margin-bottom: var(--spacing-2);
    color: var(--dark-100);
  }

  pre {
    white-space: pre-wrap;
    word-wrap: break-word;
  }
`;

class ErrorBoundary extends Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = {
            hasError: false,
            error: null,
            errorInfo: null
        };
    }

    static getDerivedStateFromError(_error: Error): Partial<State> {
        // Update state so the next render will show the fallback UI
        return { hasError: true };
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
        // Log error details for debugging
        console.error('Error Boundary caught an error:', error, errorInfo);

        this.setState({
            error,
            errorInfo
        });

    }

    handleReload = (): void => {
        window.location.reload();
    };

    render(): ReactNode {
        if (this.state.hasError) {
            // Use caller-supplied fallback when provided
            if (this.props.fallback) {
                return this.props.fallback;
            }
            return (
                <ErrorFallback>
                    <ErrorContainer>
                        <ErrorIcon>
                            <ShieldSVG size={56} />
                        </ErrorIcon>
                        <ErrorTitle>Oops! Something went wrong</ErrorTitle>
                        <ErrorMessage>
                            We're sorry for the inconvenience. An unexpected error occurred while rendering this page.
                            Please try reloading the page or contact support if the problem persists.
                        </ErrorMessage>
                        <Button $variant="primary" $size="md" onClick={this.handleReload}>
                            Reload Page
                        </Button>

                        {import.meta.env.DEV && this.state.error && (
                            <ErrorDetails>
                                <summary>Error Details (Development Only)</summary>
                                <pre>
                                    <strong>Error:</strong> {this.state.error.toString()}
                                    {'\n\n'}
                                    <strong>Component Stack:</strong>
                                    {this.state.errorInfo?.componentStack}
                                </pre>
                            </ErrorDetails>
                        )}
                    </ErrorContainer>
                </ErrorFallback>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
