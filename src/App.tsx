import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LazyMotion, domAnimation, MotionConfig } from 'framer-motion';
import styled from 'styled-components';
import { FullScreenLoading } from './components/LoadingSpinner';
import ScrollToTop from './components/ScrollToTop';
import Breadcrumb from './components/Breadcrumb';
import ErrorBoundary, { PageError } from './components/ErrorBoundary';
import { ThemeProvider } from './styles/theme';
import { ROUTES, normalizeRoutePath } from './utils/routes';

const loadNavbar = () => import('./components/Navbar');
const loadFooter = () => import('./components/Footer');
const loadExitIntentPopup = () => import('./components/ExitIntentPopup');

const loadHome = () => import('./pages/Home');
const loadAbout = () => import('./pages/About');
const loadProjects = () => import('./pages/Projects');
const loadProjectPage = () => import('./pages/projects/ProjectPage');
const loadContact = () => import('./pages/Contact');
const loadBlog = () => import('./pages/Blog');
const loadCertifications = () => import('./pages/Certifications');
const loadNotFound = () => import('./pages/NotFound');

const Navbar = lazy(loadNavbar);
const Footer = lazy(loadFooter);
const ExitIntentPopup = lazy(loadExitIntentPopup);

const Home = lazy(loadHome);
const About = lazy(loadAbout);
const Projects = lazy(loadProjects);
const ProjectPage = lazy(loadProjectPage);
const Contact = lazy(loadContact);
const Blog = lazy(loadBlog);
const Certifications = lazy(loadCertifications);
const NotFound = lazy(loadNotFound);

/** Preload shell and active route chunks before first React render so
 *  prerendered HTML is never replaced by a loading spinner on arrival. */
export async function preloadInitialRoute(pathname: string): Promise<void> {
  const normalized = normalizeRoutePath(pathname);
  let routeLoader: () => Promise<unknown> = loadNotFound;

  if (normalized === ROUTES.HOME) routeLoader = loadHome;
  else if (normalized === ROUTES.ABOUT) routeLoader = loadAbout;
  else if (normalized === ROUTES.PROJECTS) routeLoader = loadProjects;
  else if (normalized.startsWith(ROUTES.PROJECTS)) routeLoader = loadProjectPage;
  else if (normalized === ROUTES.BLOG) routeLoader = loadBlog;
  else if (normalized === ROUTES.CERTIFICATIONS) routeLoader = loadCertifications;
  else if (normalized === ROUTES.CONTACT) routeLoader = loadContact;

  await Promise.all([loadNavbar(), loadFooter(), routeLoader()]);
}

const SkipLink = styled.a`
  position: absolute;
  left: -9999px;
  z-index: 9999;
  padding: var(--spacing-3) var(--spacing-5);
  border-radius: var(--radius-sm);
  background: var(--cta-primary-bg);
  color: var(--cta-primary-fg);
  font-family: var(--font-body);
  font-size: var(--text-sm);
  font-weight: var(--font-medium);

  &:focus {
    left: 50%;
    transform: translateX(-50%);
    top: var(--spacing-4);
  }
`;

function AppRoutes() {
  return (
    <Suspense fallback={<FullScreenLoading text="Loading Page..." />}>
      <Routes>
        <Route path={ROUTES.HOME} element={
          <ErrorBoundary fallback={<PageError message="Home page failed to load" />}>
            <Home />
          </ErrorBoundary>
        } />
        <Route path={ROUTES.ABOUT} element={
          <ErrorBoundary fallback={<PageError message="About page failed to load" />}>
            <About />
          </ErrorBoundary>
        } />
        <Route path={ROUTES.PROJECTS} element={
          <ErrorBoundary fallback={<PageError message="Projects page failed to load" />}>
            <Projects />
          </ErrorBoundary>
        } />
        <Route path={`${ROUTES.PROJECTS}:slug`} element={
          <ErrorBoundary fallback={<PageError message="Case study failed to load" />}>
            <ProjectPage />
          </ErrorBoundary>
        } />
        <Route path={ROUTES.BLOG} element={
          <ErrorBoundary fallback={<PageError message="Blog page failed to load" />}>
            <Blog />
          </ErrorBoundary>
        } />
        <Route path={ROUTES.CERTIFICATIONS} element={
          <ErrorBoundary fallback={<PageError message="Certifications page failed to load" />}>
            <Certifications />
          </ErrorBoundary>
        } />
        <Route path={ROUTES.CONTACT} element={
          <ErrorBoundary fallback={<PageError message="Contact page failed to load" />}>
            <Contact />
          </ErrorBoundary>
        } />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

function App() {
  return (
    <ThemeProvider>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <Router>
            <ScrollToTop />
            <Suspense fallback={null}>
              <ExitIntentPopup />
            </Suspense>
            <Breadcrumb />
            <SkipLink href="#main-content">Skip to main content</SkipLink>
            <Suspense fallback={null}>
              <Navbar />
            </Suspense>
            <main id="main-content" role="main" tabIndex={-1} style={{ minHeight: 'calc(100vh - 80px)' }}>
              <AppRoutes />
            </main>
            <Suspense fallback={null}>
              <Footer />
            </Suspense>
          </Router>
        </MotionConfig>
      </LazyMotion>
    </ThemeProvider>
  );
}

export default App;
