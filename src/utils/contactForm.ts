export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactFormField = keyof ContactFormValues;

export type ContactFormErrors = Partial<Record<ContactFormField, string>>;

export const CONTACT_FORM_NAME = 'contact';

export const NETLIFY_SUBJECT_TEMPLATE =
  'New Portfolio Inquiry — Contact Form (%{submissionId})';

export const CONTACT_SUCCESS_MESSAGE =
  "Your message has been received successfully. Thank you for reaching out. I'll get back to you as soon as possible.";

export const SUBMISSION_COOLDOWN_MS = 15_000;
export const REQUEST_TIMEOUT_MS = 15_000;

const COOLDOWN_STORAGE_KEY = 'rnr_contact_last_submit';
const FINGERPRINT_STORAGE_KEY = 'rnr_contact_last_hash';

const RESERVED_NON_ROUTABLE_TLDS = new Set([
  'arpa',
  'invalid',
  'local',
  'localhost',
  'test',
]);

const LOCAL_PART_RE = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+$/;
const DOMAIN_LABEL_RE = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/;
const ALPHA_TLD_RE = /^[a-zA-Z]{2,63}$/;
const PUNYCODE_TLD_RE = /^xn--[a-zA-Z0-9]{2,59}$/;

/** Strip ASCII control characters (except newlines/tabs inside message body). */
export function stripUnsafeControlChars(value: string, preserveNewlines = false): string {
  let out = '';
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (preserveNewlines && (code === 10 || code === 13 || code === 9)) {
      out += value[i];
      continue;
    }
    if ((code >= 0 && code <= 31) || code === 127) {
      continue;
    }
    out += value[i];
  }
  return out;
}

/** Validate an email address with strict syntax and domain structure checks. */
export function validateEmail(rawValue: string): string | undefined {
  const email = stripUnsafeControlChars(rawValue).trim();
  if (!email) {
    return 'Please enter your email address.';
  }
  if (/\s/.test(rawValue.trim())) {
    return 'Email address cannot contain spaces.';
  }
  if (email.length > 254) {
    return 'Email address is too long (maximum 254 characters).';
  }

  const atParts = email.split('@');
  if (atParts.length !== 2) {
    return 'Enter a valid email address (for example, you@domain.com).';
  }

  const [local, domain] = atParts;
  if (!local || local.length > 64) {
    return 'Enter a valid email address (for example, you@domain.com).';
  }
  if (local.startsWith('.') || local.endsWith('.') || local.includes('..')) {
    return 'Enter a valid email address (for example, you@domain.com).';
  }
  if (!LOCAL_PART_RE.test(local)) {
    return 'Email contains unsupported characters before the @ symbol.';
  }

  if (!domain || domain.length > 253) {
    return 'Enter an email address with a valid domain (for example, you@domain.com).';
  }
  if (domain.startsWith('.') || domain.endsWith('.') || domain.includes('..')) {
    return 'Enter an email address with a valid domain (for example, you@domain.com).';
  }

  const labels = domain.split('.');
  if (labels.length < 2) {
    return 'Enter an email address with a full domain (for example, you@domain.com).';
  }

  for (const label of labels) {
    if (!DOMAIN_LABEL_RE.test(label)) {
      return 'Enter an email address with a valid domain (for example, you@domain.com).';
    }
  }

  const tld = labels[labels.length - 1].toLowerCase();
  if (RESERVED_NON_ROUTABLE_TLDS.has(tld)) {
    return 'Please use a valid, deliverable email domain.';
  }
  if (!ALPHA_TLD_RE.test(tld) && !PUNYCODE_TLD_RE.test(tld)) {
    return 'Enter an email address with a valid top-level domain.';
  }

  return undefined;
}

export function validateField(field: ContactFormField, rawValue: string): string | undefined {
  const cleaned = stripUnsafeControlChars(rawValue, field === 'message').trim();

  if (field === 'name') {
    if (!cleaned) return 'Please enter your name.';
    if (cleaned.length < 2) return 'Name must be at least 2 characters.';
    if (cleaned.length > 100) return 'Name must be 100 characters or fewer.';
    return undefined;
  }

  if (field === 'email') {
    return validateEmail(rawValue);
  }

  if (field === 'subject') {
    if (!cleaned) return 'Please enter a subject.';
    if (cleaned.length < 3) return 'Subject must be at least 3 characters.';
    if (cleaned.length > 150) return 'Subject must be 150 characters or fewer.';
    return undefined;
  }

  if (field === 'message') {
    if (!cleaned) return 'Please enter your message.';
    if (cleaned.length < 10) return 'Message must be at least 10 characters.';
    if (cleaned.length > 5000) return 'Message must be 5000 characters or fewer.';
    return undefined;
  }

  return undefined;
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const fields: ContactFormField[] = ['name', 'email', 'subject', 'message'];
  for (const field of fields) {
    const error = validateField(field, values[field]);
    if (error) errors[field] = error;
  }
  return errors;
}

export function sanitizeContactValues(values: ContactFormValues): ContactFormValues {
  return {
    name: stripUnsafeControlChars(values.name).trim(),
    email: stripUnsafeControlChars(values.email).trim(),
    subject: stripUnsafeControlChars(values.subject).trim(),
    message: stripUnsafeControlChars(values.message, true).trim(),
  };
}

export interface NetlifyPayloadOptions {
  values: ContactFormValues;
  botField?: string;
  submittedFrom?: string;
}

/** Build URL-encoded Netlify Forms payload preserving exact field parity with __forms.html. */
export function buildNetlifyPayload({
  values,
  botField = '',
  submittedFrom = '/contact/',
}: NetlifyPayloadOptions): URLSearchParams {
  const clean = sanitizeContactValues(values);
  return new URLSearchParams({
    'form-name': CONTACT_FORM_NAME,
    'bot-field': botField,
    subject: NETLIFY_SUBJECT_TEMPLATE,
    name: clean.name,
    email: clean.email,
    message_subject: clean.subject,
    message: clean.message,
    submitted_from: submittedFrom,
  });
}

export function buildSubmissionFingerprint(values: ContactFormValues): string {
  const clean = sanitizeContactValues(values);
  return `${clean.name.toLowerCase()}|${clean.email.toLowerCase()}|${clean.subject.toLowerCase()}|${clean.message}`;
}

export function getRemainingCooldownMs(
  storage: Pick<Storage, 'getItem'> | null | undefined,
  now = Date.now(),
  cooldownMs = SUBMISSION_COOLDOWN_MS
): number {
  if (!storage) return 0;
  try {
    const raw = storage.getItem(COOLDOWN_STORAGE_KEY);
    if (!raw) return 0;
    const timestamp = Number(raw);
    if (!Number.isFinite(timestamp) || timestamp <= 0 || timestamp > now) return 0;
    const elapsed = now - timestamp;
    return elapsed < cooldownMs ? cooldownMs - elapsed : 0;
  } catch {
    return 0;
  }
}

export function isRecentDuplicateSubmission(
  storage: Pick<Storage, 'getItem'> | null | undefined,
  values: ContactFormValues,
  now = Date.now(),
  windowMs = 60_000
): boolean {
  if (!storage) return false;
  try {
    const rawTime = storage.getItem(COOLDOWN_STORAGE_KEY);
    const lastHash = storage.getItem(FINGERPRINT_STORAGE_KEY);
    if (!rawTime || !lastHash) return false;
    const timestamp = Number(rawTime);
    if (!Number.isFinite(timestamp) || now - timestamp > windowMs) return false;
    return lastHash === buildSubmissionFingerprint(values);
  } catch {
    return false;
  }
}

export function recordSuccessfulSubmission(
  storage: Pick<Storage, 'setItem'> | null | undefined,
  values: ContactFormValues,
  now = Date.now()
): void {
  if (!storage) return;
  try {
    storage.setItem(COOLDOWN_STORAGE_KEY, String(now));
    storage.setItem(FINGERPRINT_STORAGE_KEY, buildSubmissionFingerprint(values));
  } catch {
    // Ignore storage failures in private browsing or restricted contexts.
  }
}

export type SubmitErrorKind = 'offline' | 'timeout' | 'http' | 'network' | 'unexpected';

export type SubmitContactResult =
  | { ok: true; simulated?: boolean }
  | { ok: false; kind: SubmitErrorKind; status?: number; message: string };

export interface SubmitContactOptions {
  payload: URLSearchParams;
  fetchImpl?: typeof fetch;
  isOnline?: boolean;
  simulateLocalSuccess?: boolean;
  timeoutMs?: number;
  fallbackEmail: string;
}

export async function submitContactPayload({
  payload,
  fetchImpl = fetch,
  isOnline = typeof navigator === 'undefined' ? true : navigator.onLine !== false,
  simulateLocalSuccess = false,
  timeoutMs = REQUEST_TIMEOUT_MS,
  fallbackEmail,
}: SubmitContactOptions): Promise<SubmitContactResult> {
  if (!isOnline) {
    return {
      ok: false,
      kind: 'offline',
      message: 'You appear to be offline. Your message is still here — please check your connection and try again.',
    };
  }

  if (simulateLocalSuccess) {
    await new Promise((resolve) => setTimeout(resolve, 450));
    return { ok: true, simulated: true };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetchImpl('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: payload.toString(),
      signal: controller.signal,
    });

    if (!response || typeof response.ok !== 'boolean') {
      return {
        ok: false,
        kind: 'unexpected',
        message: `Received an unexpected response. Your message is preserved — please try again or email ${fallbackEmail}.`,
      };
    }

    const redirectedToNotFound =
      Boolean(response.redirected) &&
      typeof response.url === 'string' &&
      /\/404(?:\.html)?(?:$|\?)/.test(response.url);

    if (!response.ok || redirectedToNotFound) {
      return {
        ok: false,
        kind: 'http',
        status: response.status,
        message: `Unable to send your message right now (status ${response.status || 'error'}). Your text is preserved — please try again or email ${fallbackEmail}.`,
      };
    }

    return { ok: true };
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      return {
        ok: false,
        kind: 'timeout',
        message: 'The request timed out before completing. Your message is preserved — please try again.',
      };
    }
    return {
      ok: false,
      kind: 'network',
      message: `Network error while sending your message. Your text is preserved — please try again or email ${fallbackEmail}.`,
    };
  } finally {
    clearTimeout(timer);
  }
}
