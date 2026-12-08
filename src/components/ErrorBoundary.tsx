import React, { Component, ReactNode } from 'react';
import styled from 'styled-components';
import { surfaceBox } from '../styles/surfaces';
import { Button } from './layout/primitives';
import { ShieldSVG } from './icons';

interface Props {
    children: ReactNode;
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
  color: var(--text-primary);
  text-align: center;
`;

const ErrorContainer = styled.div`
  ${surfaceBox};
  border-top: 2px solid var(--accent-primary);
  border-radius: var(--radius-xs);
  max-width: 560px;
  padding: var(--spacing-10);
`;

const ErrorIcon = styled.div`
  color: var(--accent-text);
  margin-bottom: var(--spacing-5);
  display: inline-flex;
`;

const ErrorTitle = styled.h1`
  font-family: var(--font-display);
  font-size: var(--text-3xl);
  font-weight: var(--font-semibold);
  margin-bottom: var(--spacing-3);
  color: var(--text-primary);
`;

const ErrorMessage = styled.p`
  font-size: var(--text-base);
  margin-bottom: var(--spacing-8);
  color: var(--text-secondary);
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
  color: var(--text-secondary);

  h2 {
    font-family: var(--font-display);
    font-size: var(--text-2xl);
    margin-bottom: var(--spacing-3);
    color: var(--text-primary);
  }
`;

const PageErrorAction = styled(Button)`
  margin-top: var(--spacing-5);
`;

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
  background: var(--bg-base);
  border: 1px solid var(--border-default);
  padding: var(--spacing-4);
  border-radius: var(--radius-xs);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--text-secondary);
  max-height: 200px;
  overflow-y: auto;

  summary {
    cursor: pointer;
    font-weight: var(--font-medium);
    margin-bottom: var(--spacing-2);
    color: var(--text-primary);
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
        return { hasError: true };
    }

    componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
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
            if (this.props.fallback) {
                return this.props.fallback;
            }
            return (
                <ErrorFallback>
                    <ErrorContainer>
                        <ErrorIcon aria-hidden="true">
                            <ShieldSVG size={44} />
                        </ErrorIcon>
                        <ErrorTitle>Something went wrong</ErrorTitle>
                        <ErrorMessage>
                            An unexpected error occurred while rendering this page.
                            Please try reloading the page or reach out if the problem persists.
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
