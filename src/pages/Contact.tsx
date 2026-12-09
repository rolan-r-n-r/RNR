import React, { useRef, useState } from 'react';
import styled, { css } from 'styled-components';
import { m, AnimatePresence } from 'framer-motion';
import SEO from '../components/SEO';
import FAQSchema from '../components/FAQSchema';
import { Container, RegisterRow, buttonStyles, ButtonVariant, ButtonSize } from '../components/layout/primitives';
import { DevToSVG, GitHubSVG, InstagramSVG, LinkedInSVG, XSVG } from '../components/icons';
import { AVAILABILITY, EMAIL, SITE_URL, SOCIALS } from '../utils/site';
import { ROUTES } from '../utils/routes';
import { FAQ_ITEMS } from '../data/faq';
import {
  CONTACT_FORM_NAME,
  CONTACT_SUCCESS_MESSAGE,
  ContactFormErrors,
  ContactFormField,
  ContactFormValues,
  NETLIFY_SUBJECT_TEMPLATE,
  buildNetlifyPayload,
  getRemainingCooldownMs,
  isRecentDuplicateSubmission,
  recordSuccessfulSubmission,
  submitContactPayload,
  validateContactForm,
  validateField,
} from '../utils/contactForm';

/* ══════════════════════════════════════════════════════════════════════════
   LAYOUT
   ══════════════════════════════════════════════════════════════════════════ */

const PageWrapper = styled.div`
  box-sizing: border-box;
  width: 100%;
  padding-top: calc(var(--nav-height) + var(--spacing-8));
  padding-bottom: var(--spacing-24);

  @media (max-width: 1024px) { padding-top: calc(var(--nav-height) + var(--spacing-6)); padding-bottom: var(--spacing-16); }
  @media (max-width: 768px)  { padding-top: calc(var(--nav-height) + var(--spacing-6)); padding-bottom: var(--spacing-14); }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: minmax(300px, 420px) 1fr;
  gap: var(--spacing-14);
  align-items: start;

  @media (max-width: 1024px) {
    grid-template-columns: minmax(260px, 360px) 1fr;
    gap: var(--spacing-10);
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: var(--spacing-8);
  }
`;

/* ══════════════════════════════════════════════════════════════════════════
   LEFT COLUMN — INFO PANEL
   ══════════════════════════════════════════════════════════════════════════ */

const InfoPanel = styled.div`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
`;

const IntroSection = styled.div`
  padding-bottom: var(--spacing-8);
  border-bottom: 1px solid var(--border-default);
  margin-bottom: var(--spacing-8);
`;

const PageLabel = styled.p`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  font-weight: var(--font-medium);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--accent-text);
  margin: 0 0 var(--spacing-4);

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    background: var(--accent-primary);
    flex-shrink: 0;
  }
`;

const Headline = styled.h1`
  font-family: var(--font-display);
  font-size: clamp(2.25rem, 1.4rem + 2.6vw, 3.4rem);
  font-weight: var(--font-semibold);
  font-stretch: 104%;
  color: var(--text-primary);
  letter-spacing: var(--tracking-tighter);
  line-height: 0.98;
  margin: 0 0 var(--spacing-5);

  span {
    display: block;
    margin-top: var(--spacing-2);
    font-size: 0.78em;
    font-weight: var(--font-medium);
    font-stretch: 94%;
    color: var(--text-muted);
    letter-spacing: -0.02em;
  }
`;

const Subline = styled.p`
  font-size: var(--text-base);
  color: var(--text-secondary);
  line-height: var(--leading-relaxed);
  margin: 0 0 var(--spacing-6);
  max-width: 40ch;
`;

const AvailStatus = styled.div`
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-2);
  padding: 6px 10px;
  background: var(--surface-bg);
  border: 1px solid var(--border-default);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--font-medium);
  color: var(--text-primary);
  width: fit-content;
`;

const StatusSquare = styled.span`
  width: 7px;
  height: 7px;
  background: var(--accent-primary);
  flex-shrink: 0;
`;

/* ─── Details table ─────────────────────────────────────────────────────── */

const DetailsSection = styled.div``;

const BlockLabel = styled.p`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--text-muted);
  margin: 0 0 var(--spacing-4);
`;

const DetailsTable = styled.dl`
  margin: 0;
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--border-default);
`;

const DetailsRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: var(--spacing-4);
  padding: var(--spacing-3) 0;
  border-bottom: 1px solid var(--border-default);

  @media (max-width: 420px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 3px;
  }
`;

const DetailsKey = styled.dt`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  letter-spacing: var(--tracking-wider);
  text-transform: uppercase;
  color: var(--text-muted);
  font-weight: var(--font-medium);
  flex-shrink: 0;
`;

const DetailsVal = styled.dd`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--text-primary);
  text-align: right;
  margin: 0;

  @media (max-width: 420px) {
    text-align: left;
  }
`;

/* ─── Social links ──────────────────────────────────────────────────────── */

const SocialsSection = styled.section`
  margin-top: var(--spacing-14);
  padding-top: var(--spacing-10);
  border-top: 1px solid var(--border-default);

  @media (max-width: 768px) {
    margin-top: var(--spacing-10);
    padding-top: var(--spacing-8);
  }
`;

const SocialList = styled.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: var(--spacing-4);

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const SocialLink = styled.a`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-2);
  padding: 12px 14px;
  border-radius: var(--radius-xs);
  background: var(--surface-bg);
  border: 1px solid var(--border-default);
  text-decoration: none;
  color: var(--text-muted);
  transition: background var(--transition-fast), border-color var(--transition-fast), color var(--transition-fast);
  min-height: 52px;
  min-width: 0;

  &:hover {
    background: var(--surface-bg-hover);
    border-color: var(--border-strong);
    color: var(--accent-text);
  }

  &:focus-visible {
    outline: 2px solid var(--focus-ring);
    outline-offset: 2px;
  }
`;

const SocialLeft = styled.div`
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
`;

const SocialIconBox = styled.span`
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: var(--text-secondary);
  transition: color var(--transition-fast);

  svg {
    width: 15px;
    height: 15px;
    fill: currentColor;
  }

  ${SocialLink}:hover & {
    color: var(--accent-text);
  }
`;

const SocialName = styled.span`
  font-size: var(--text-sm);
  font-weight: var(--font-medium);
  color: var(--text-primary);
  white-space: nowrap;
`;

const SocialRight = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
`;

const SocialHandle = styled.span`
  font-size: var(--text-xs);
  font-family: var(--font-mono);
  color: var(--text-muted);
  white-space: nowrap;
`;

const ArrowSVG = () => (
  <svg width="11" height="11" viewBox="0 0 11 11" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M2 9 9 2M4 2h5v5" />
  </svg>
);

/* ─── FAQ ───────────────────────────────────────────────────────────────── */

const FaqSection = styled.section`
  margin-top: var(--spacing-12);
  padding-top: var(--spacing-12);
  border-top: 1px solid var(--border-default);
`;

const FaqTitle = styled.h2`
  font-family: var(--font-display);
  font-size: var(--text-2xl);
  font-weight: var(--font-semibold);
  font-stretch: 98%;
  color: var(--text-primary);
  letter-spacing: var(--tracking-tight);
  margin-bottom: var(--spacing-8);
`;

const FaqList = styled.dl`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-6) var(--spacing-10);
  margin: 0;

  @media (min-width: 769px) {
    > div:last-child:nth-child(odd) {
      grid-column: 1 / -1;
    }
  }

  @media (max-width: 768px) { grid-template-columns: 1fr; }
`;

const FaqItem = styled.div`
  padding: var(--spacing-5) 0;
  border-top: 1px solid var(--border-default);
`;

const FaqQuestion = styled.dt`
  font-family: var(--font-display);
  font-size: var(--text-lg);
  font-weight: var(--font-semibold);
  font-stretch: 98%;
  color: var(--text-primary);
  margin-bottom: var(--spacing-2);
`;

const FaqAnswer = styled.dd`
  margin: 0;
  font-size: var(--text-sm);
  color: var(--text-secondary);
  line-height: var(--leading-body);
`;

/* ══════════════════════════════════════════════════════════════════════════
   RIGHT COLUMN — SPECIFICATION FORM SHEET
   ══════════════════════════════════════════════════════════════════════════ */

const FormCard = styled.div`
  background: var(--surface-bg);
  border: 1px solid var(--border-default);
  border-top: 2px solid var(--text-primary);
  border-radius: var(--radius-xs);
  box-sizing: border-box;
  width: 100%;
  height: auto;
  min-height: fit-content;
  overflow: hidden;
`;

const CardHead = styled.div`
  box-sizing: border-box;
  padding: var(--spacing-6) var(--spacing-8);
  background: var(--bg-blueprint);
  border-bottom: 1px solid var(--border-default);

  @media (max-width: 1024px) { padding: var(--spacing-6); }
  @media (max-width: 768px)  { padding: var(--spacing-5); }
`;

const CardTitle = styled.h2`
  font-family: var(--font-display);
  font-size: var(--text-2xl);
  font-weight: var(--font-semibold);
  font-stretch: 98%;
  color: var(--text-primary);
  letter-spacing: var(--tracking-tight);
  margin: 0 0 6px;
`;

const CardSubtitle = styled.p`
  font-size: var(--text-sm);
  color: var(--text-secondary);
  line-height: var(--leading-relaxed);
  margin: 0;
`;

const CardBody = styled.form`
  box-sizing: border-box;
  padding: var(--spacing-8);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-5);

  @media (max-width: 1024px) { padding: var(--spacing-6); }
  @media (max-width: 768px)  { padding: var(--spacing-5); }
`;

const FieldRow = styled.div`
  box-sizing: border-box;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--spacing-4);

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

const FieldGroup = styled.div`
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const FieldLabelRow = styled.div`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: var(--spacing-2);
`;

const FieldLabel = styled.label`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  color: var(--text-secondary);

  span {
    color: var(--accent-text);
  }
`;

const CharCounter = styled.span<{ $nearLimit?: boolean }>`
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  color: ${p => (p.$nearLimit ? 'var(--accent-text)' : 'var(--text-muted)')};
  font-variant-numeric: tabular-nums;
`;

const fieldBase = css`
  box-sizing: border-box;
  width: 100%;
  padding: 11px 14px;
  border-radius: var(--radius-xs);
  background: var(--input-bg);
  color: var(--text-primary);
  font-size: max(1rem, 0.9375rem);
  font-family: inherit;
  line-height: var(--leading-normal);
  transition: border-color var(--transition-fast), box-shadow var(--transition-fast);

  &::placeholder { color: var(--text-muted); }

  &:focus {
    background: var(--input-bg);
  }

  &:focus-visible {
    outline: 2px solid var(--focus-ring);
    outline-offset: 2px;
  }

  &[readonly] {
    opacity: 0.78;
  }
`;

const FieldInput = styled.input<{ $err?: boolean }>`
  ${fieldBase}
  border: 1px solid ${p => (p.$err ? 'var(--error)' : 'var(--input-border)')};
  min-height: 48px;

  &:focus {
    border-color: ${p => (p.$err ? 'var(--error)' : 'var(--accent-primary)')};
  }
`;

const FieldTextarea = styled.textarea<{ $err?: boolean }>`
  ${fieldBase}
  border: 1px solid ${p => (p.$err ? 'var(--error)' : 'var(--input-border)')};
  min-height: 160px;
  resize: vertical;

  &:focus {
    border-color: ${p => (p.$err ? 'var(--error)' : 'var(--accent-primary)')};
  }
`;

const FieldError = styled(m.p)`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--error);
  margin: 0;
  line-height: var(--leading-snug);
`;

const FormActions = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-4);
  flex-wrap: wrap;
  padding-top: var(--spacing-2);

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

const SubmitBtn = styled(m.button)<{ $variant?: ButtonVariant; $size?: ButtonSize }>`
  ${buttonStyles}
  white-space: nowrap;

  &:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }

  @media (max-width: 640px) { width: 100%; }
`;

const DirectLink = styled.a`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--text-secondary);
  text-decoration: none;
  transition: color var(--transition-fast);
  min-height: 44px;
  display: flex;
  align-items: center;

  &:hover { color: var(--accent-text); }
  &:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; border-radius: var(--radius-xs); }

  @media (max-width: 640px) { justify-content: center; }
`;

const StatusBanner = styled(m.div)<{ $t: 'success' | 'error' }>`
  box-sizing: border-box;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--spacing-3);
  flex-wrap: wrap;
  padding: 14px 16px;
  border-radius: var(--radius-xs);
  border: 1px solid ${p => (p.$t === 'success' ? 'rgba(var(--success-rgb), 0.35)' : 'rgba(var(--error-rgb), 0.35)')};
  background: ${p => (p.$t === 'success' ? 'rgba(var(--success-rgb), 0.08)' : 'rgba(var(--error-rgb), 0.08)')};
  color: ${p => (p.$t === 'success' ? 'var(--success)' : 'var(--error)')};
  font-size: var(--text-sm);
  line-height: var(--leading-normal);
`;

const StatusContent = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  flex: 1 1 240px;

  svg {
    flex-shrink: 0;
    margin-top: 2px;
  }
`;

const RetryButton = styled.button`
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  font-weight: var(--font-semibold);
  letter-spacing: var(--tracking-wider);
  text-transform: uppercase;
  color: var(--error);
  border: 1px solid rgba(var(--error-rgb), 0.45);
  background: transparent;
  padding: 8px 12px;
  min-height: 36px;
  border-radius: var(--radius-xs);
  flex-shrink: 0;
  transition: background var(--transition-fast), border-color var(--transition-fast);

  &:hover:not(:disabled) {
    background: rgba(var(--error-rgb), 0.12);
    border-color: var(--error);
  }

  &:focus-visible {
    outline: 2px solid var(--focus-ring);
    outline-offset: 2px;
  }
`;

const Spinner = () => (
  <m.span
    aria-hidden="true"
    animate={{ rotate: 360 }}
    transition={{ repeat: Infinity, duration: 0.9, ease: 'linear' }}
    style={{
      display: 'inline-block',
      width: 13,
      height: 13,
      border: '2px solid rgba(128, 128, 128, 0.35)',
      borderTopColor: 'var(--cta-primary-fg)',
      borderRadius: '50%',
    }}
  />
);

const StatusIcon: React.FC<{ kind: 'success' | 'error' }> = ({ kind }) => (
  kind === 'success' ? (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" />
      <path d="m5.2 8.2 1.9 1.9 3.7-4" />
    </svg>
  ) : (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" />
      <path d="M8 4.8v3.6M8 11.1h.01" />
    </svg>
  )
);

/* ─── Data ────────────────────────────────────────────────────────────────── */

const SOCIAL_ICONS: Record<string, React.ComponentType<{ size?: number }>> = {
  GitHub: GitHubSVG,
  LinkedIn: LinkedInSVG,
  X: XSVG,
  Instagram: InstagramSVG,
  'Dev.to': DevToSVG,
};

const socials = SOCIALS.map(social => ({
  ...social,
  Icon: SOCIAL_ICONS[social.name],
}));

/* ─── Types ───────────────────────────────────────────────────────────────── */

interface StatusState {
  t: 'success' | 'error';
  msg: string;
  canRetry?: boolean;
}

const INITIAL_FORM: ContactFormValues = { name: '', email: '', subject: '', message: '' };
const FIELD_INPUT_IDS: Record<ContactFormField, string> = {
  name: 'c-name',
  email: 'c-email',
  subject: 'c-subject',
  message: 'c-message',
};

/* ══════════════════════════════════════════════════════════════════════════
   COMPONENT
   ══════════════════════════════════════════════════════════════════════════ */

const Contact: React.FC = () => {
  const [form, setForm] = useState<ContactFormValues>(INITIAL_FORM);
  const [botField, setBotField] = useState('');
  const [errs, setErrs] = useState<ContactFormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<ContactFormField, boolean>>>({});
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<StatusState | null>(null);
  const inFlightRef = useRef(false);

  const submittedFrom =
    typeof window !== 'undefined'
      ? `${SITE_URL}${window.location.pathname}`
      : `${SITE_URL}${ROUTES.CONTACT}`;

  const updateField = (field: ContactFormField, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
    setTouched(prev => (prev[field] ? prev : { ...prev, [field]: true }));
    if (status?.t === 'success') setStatus(null);
    if (errs[field]) {
      const nextErr = validateField(field, value);
      setErrs(prev => ({ ...prev, [field]: nextErr }));
    }
  };

  const handleFieldBlur = (field: ContactFormField) => {
    if (!touched[field] && !form[field].trim()) return;
    const msg = validateField(field, form[field]);
    setErrs(prev => ({ ...prev, [field]: msg }));
  };

  const runSubmission = async () => {
    if (inFlightRef.current) return;

    const found = validateContactForm(form);
    setErrs(found);
    if (Object.keys(found).length > 0) {
      const order: ContactFormField[] = ['name', 'email', 'subject', 'message'];
      const firstBad = order.find(k => found[k]);
      if (firstBad) document.getElementById(FIELD_INPUT_IDS[firstBad])?.focus();
      return;
    }

    const storage = typeof window !== 'undefined' ? window.sessionStorage : null;
    const remainingMs = getRemainingCooldownMs(storage);
    if (remainingMs > 0 || isRecentDuplicateSubmission(storage, form)) {
      const waitSeconds = Math.max(1, Math.ceil(remainingMs / 1000));
      setStatus({
        t: 'error',
        msg:
          remainingMs > 0
            ? `Your previous message was just sent. Please wait ${waitSeconds}s before sending another.`
            : 'This exact message was just submitted. Please update your message before sending again.',
        canRetry: false,
      });
      return;
    }

    inFlightRef.current = true;
    setBusy(true);
    setStatus(null);

    try {
      const payload = buildNetlifyPayload({
        values: form,
        botField,
        submittedFrom,
      });

      const isLocalPreview =
        typeof window !== 'undefined' &&
        ['localhost', '127.0.0.1'].includes(window.location.hostname) &&
        window.location.port !== '8888';

      const result = await submitContactPayload({
        payload,
        simulateLocalSuccess: isLocalPreview,
        fallbackEmail: EMAIL,
      });

      if (result.ok) {
        recordSuccessfulSubmission(storage, form);
        setStatus({ t: 'success', msg: CONTACT_SUCCESS_MESSAGE, canRetry: false });
        setForm(INITIAL_FORM);
        setBotField('');
        setErrs({});
        setTouched({});
      } else {
        setStatus({ t: 'error', msg: result.message, canRetry: true });
      }
    } finally {
      inFlightRef.current = false;
      setBusy(false);
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    await runSubmission();
  };

  return (
    <>
      <SEO
        title="Contact & Hire Rolan Lobo — Software Developer"
        description="Available for freelance, contract, and remote engineering roles across web, desktop, and security tools. Direct contact, FAQs, and 24-hour response."
        keywords="Contact Rolan Lobo, Rolan RNR, Hire Software Developer, Freelance Developer India, Privacy Developer, Security Software Consultant"
        url={`${SITE_URL}${ROUTES.CONTACT}`}
      />
      <FAQSchema />

      <PageWrapper>
        <Container>
          <RegisterRow
            $compactMobile
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <span>05 / CONTACT</span>
            <span>DIRECT INQUIRY TERMINAL</span>
            <span>IST · UTC +5:30</span>
          </RegisterRow>

          <Grid>
            <InfoPanel>
              <IntroSection>
                <PageLabel>Contact // Inquiry</PageLabel>
                <Headline>
                  Let's build
                  <span>something solid.</span>
                </Headline>
                <Subline>
                  Open to freelance projects, contracts, and collaborations.
                  I read every message and reply within 24 hours with honest
                  thoughts on how I can help.
                </Subline>
                <AvailStatus>
                  <StatusSquare aria-hidden="true" />
                  {AVAILABILITY}
                </AvailStatus>
              </IntroSection>

              <DetailsSection>
                <BlockLabel>SPEC // Operational Parameters</BlockLabel>
                <DetailsTable>
                  {[
                    ['Location',    'Karnataka, India'],
                    ['Timezone',    'IST · UTC +5:30'],
                    ['Response',    'Within 24 hours'],
                    ['Work type',   'Remote · Async-friendly'],
                    ['Engagements', 'Freelance · Contract · Full-time'],
                  ].map(([k, v]) => (
                    <DetailsRow key={k}>
                      <DetailsKey>{k}</DetailsKey>
                      <DetailsVal>{v}</DetailsVal>
                    </DetailsRow>
                  ))}
                </DetailsTable>
              </DetailsSection>
            </InfoPanel>

            <m.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <FormCard>
                <CardHead>
                  <CardTitle id="contact-form-title">Send a message</CardTitle>
                  <CardSubtitle>
                    Tell me what you're working on — I'll respond with honest thoughts on how I can help.
                  </CardSubtitle>
                </CardHead>

                <CardBody
                  name={CONTACT_FORM_NAME}
                  method="POST"
                  data-netlify="true"
                  data-netlify-honeypot="bot-field"
                  onSubmit={submit}
                  aria-labelledby="contact-form-title"
                  noValidate
                >
                  <input type="hidden" name="form-name" value={CONTACT_FORM_NAME} />
                  <input type="hidden" name="subject" data-remove-prefix value={NETLIFY_SUBJECT_TEMPLATE} />
                  <input type="hidden" name="submitted_from" value={submittedFrom} />
                  <p hidden aria-hidden="true">
                    <label htmlFor="c-bot-field">
                      Leave this field empty:
                      <input
                        id="c-bot-field"
                        name="bot-field"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        value={botField}
                        onChange={e => setBotField(e.target.value)}
                      />
                    </label>
                  </p>

                  <FieldRow>
                    <FieldGroup>
                      <FieldLabel htmlFor="c-name">Name <span aria-hidden="true">*</span></FieldLabel>
                      <FieldInput
                        type="text" id="c-name" name="name" required aria-required="true"
                        aria-invalid={errs.name ? 'true' : 'false'}
                        aria-describedby={errs.name ? 'c-name-err' : undefined}
                        placeholder="Your name" value={form.name}
                        onChange={e => updateField('name', e.target.value)}
                        onBlur={() => handleFieldBlur('name')}
                        readOnly={busy}
                        $err={!!errs.name} minLength={2} maxLength={100} autoComplete="name" enterKeyHint="next"
                      />
                      <AnimatePresence>
                        {errs.name && <FieldError id="c-name-err" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>{errs.name}</FieldError>}
                      </AnimatePresence>
                    </FieldGroup>

                    <FieldGroup>
                      <FieldLabel htmlFor="c-email">Email <span aria-hidden="true">*</span></FieldLabel>
                      <FieldInput
                        type="email" id="c-email" name="email" required aria-required="true"
                        aria-invalid={errs.email ? 'true' : 'false'}
                        aria-describedby={errs.email ? 'c-email-err' : undefined}
                        placeholder="you@example.com" value={form.email}
                        onChange={e => updateField('email', e.target.value)}
                        onBlur={() => handleFieldBlur('email')}
                        readOnly={busy}
                        $err={!!errs.email} maxLength={254} autoComplete="email" autoCorrect="off" autoCapitalize="none" spellCheck={false} inputMode="email" enterKeyHint="next"
                      />
                      <AnimatePresence>
                        {errs.email && <FieldError id="c-email-err" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>{errs.email}</FieldError>}
                      </AnimatePresence>
                    </FieldGroup>
                  </FieldRow>

                  <FieldGroup>
                    <FieldLabel htmlFor="c-subject">Subject <span aria-hidden="true">*</span></FieldLabel>
                    <FieldInput
                      type="text" id="c-subject" name="message_subject" required aria-required="true"
                      aria-invalid={errs.subject ? 'true' : 'false'}
                      aria-describedby={errs.subject ? 'c-sub-err' : undefined}
                      placeholder="What's on your mind?" value={form.subject}
                      onChange={e => updateField('subject', e.target.value)}
                      onBlur={() => handleFieldBlur('subject')}
                      readOnly={busy}
                      $err={!!errs.subject} minLength={3} maxLength={150} enterKeyHint="next"
                    />
                    <AnimatePresence>
                      {errs.subject && <FieldError id="c-sub-err" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>{errs.subject}</FieldError>}
                    </AnimatePresence>
                  </FieldGroup>

                  <FieldGroup>
                    <FieldLabelRow>
                      <FieldLabel htmlFor="c-message">Message <span aria-hidden="true">*</span></FieldLabel>
                      <CharCounter $nearLimit={form.message.length >= 4500} aria-hidden="true">
                        {form.message.length} / 5000
                      </CharCounter>
                    </FieldLabelRow>
                    <FieldTextarea
                      id="c-message" name="message" required aria-required="true"
                      aria-invalid={errs.message ? 'true' : 'false'}
                      aria-describedby={errs.message ? 'c-msg-err' : undefined}
                      placeholder="Tell me about the project, what you need, or just say hello…"
                      value={form.message}
                      onChange={e => updateField('message', e.target.value)}
                      onBlur={() => handleFieldBlur('message')}
                      readOnly={busy}
                      $err={!!errs.message} minLength={10} maxLength={5000}
                    />
                    <AnimatePresence>
                      {errs.message && <FieldError id="c-msg-err" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>{errs.message}</FieldError>}
                    </AnimatePresence>
                  </FieldGroup>

                  <FormActions>
                    <SubmitBtn
                      type="submit"
                      $variant="primary"
                      $size="md"
                      disabled={busy}
                      aria-busy={busy}
                      whileTap={busy ? undefined : { scale: 0.98 }}
                    >
                      {busy ? <><Spinner />Sending…</> : 'Send message'}
                    </SubmitBtn>
                    <DirectLink href={`mailto:${EMAIL}`} aria-label="Email Rolan directly">
                      or email directly →
                    </DirectLink>
                  </FormActions>

                  <div aria-live="polite" aria-atomic="true">
                    <AnimatePresence>
                      {status && (
                        <StatusBanner
                          $t={status.t}
                          role={status.t === 'error' ? 'alert' : 'status'}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          <StatusContent>
                            <StatusIcon kind={status.t} />
                            <span>{status.msg}</span>
                          </StatusContent>
                          {status.t === 'error' && status.canRetry && (
                            <RetryButton type="button" onClick={() => void runSubmission()} disabled={busy}>
                              Try again
                            </RetryButton>
                          )}
                        </StatusBanner>
                      )}
                    </AnimatePresence>
                  </div>
                </CardBody>
              </FormCard>
            </m.div>

          </Grid>

          <SocialsSection aria-labelledby="contact-socials-title">
            <BlockLabel id="contact-socials-title">External // Network Endpoints</BlockLabel>
            <SocialList>
              {socials.map(({ name, handle, href, Icon }) => (
                <SocialLink key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${name} — @${handle}`}>
                  <SocialLeft>
                    {Icon && <SocialIconBox><Icon /></SocialIconBox>}
                    <SocialName>{name}</SocialName>
                  </SocialLeft>
                  <SocialRight>
                    <SocialHandle>@{handle}</SocialHandle>
                    <ArrowSVG />
                  </SocialRight>
                </SocialLink>
              ))}
            </SocialList>
          </SocialsSection>

          <FaqSection aria-labelledby="contact-faq-title">
            <FaqTitle id="contact-faq-title">Common questions</FaqTitle>
            <FaqList>
              {FAQ_ITEMS.map(item => (
                <FaqItem key={item.question}>
                  <FaqQuestion>{item.question}</FaqQuestion>
                  <FaqAnswer>{item.answer}</FaqAnswer>
                </FaqItem>
              ))}
            </FaqList>
          </FaqSection>
        </Container>
      </PageWrapper>
    </>
  );
};

export default Contact;
