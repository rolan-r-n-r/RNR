import { describe, expect, it, vi } from 'vitest';
import {
  CONTACT_FORM_NAME,
  NETLIFY_SUBJECT_TEMPLATE,
  SUBMISSION_COOLDOWN_MS,
  buildNetlifyPayload,
  getRemainingCooldownMs,
  isRecentDuplicateSubmission,
  recordSuccessfulSubmission,
  sanitizeContactValues,
  submitContactPayload,
  validateContactForm,
  validateEmail,
  validateField,
} from './contactForm';

function createMemoryStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear: () => map.clear(),
    getItem: (key: string) => map.get(key) ?? null,
    key: (index: number) => Array.from(map.keys())[index] ?? null,
    removeItem: (key: string) => {
      map.delete(key);
    },
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
  };
}

describe('validateEmail', () => {
  it('accepts standard and valid complex email addresses', () => {
    expect(validateEmail('alice@example.com')).toBeUndefined();
    expect(validateEmail('  alice.smith+work@sub.domain.co.uk  ')).toBeUndefined();
    expect(validateEmail('user_123@company-name.io')).toBeUndefined();
    expect(validateEmail('contact@xn--bcher-kva.example.de')).toBeUndefined();
  });

  it('rejects empty and whitespace-only values', () => {
    expect(validateEmail('')).toBeTruthy();
    expect(validateEmail('   \t  ')).toBeTruthy();
  });

  it('rejects malformed syntax and internal spaces', () => {
    expect(validateEmail('plainaddress')).toBeTruthy();
    expect(validateEmail('alice @example.com')).toBeTruthy();
    expect(validateEmail('alice@@example.com')).toBeTruthy();
    expect(validateEmail('.alice@example.com')).toBeTruthy();
    expect(validateEmail('alice.@example.com')).toBeTruthy();
    expect(validateEmail('alice..bob@example.com')).toBeTruthy();
    expect(validateEmail('@example.com')).toBeTruthy();
    expect(validateEmail('alice@')).toBeTruthy();
  });

  it('rejects malformed or non-routable domains', () => {
    expect(validateEmail('alice@localhost')).toBeTruthy();
    expect(validateEmail('alice@localserver')).toBeTruthy();
    expect(validateEmail('alice@domain')).toBeTruthy();
    expect(validateEmail('alice@-domain.com')).toBeTruthy();
    expect(validateEmail('alice@domain-.com')).toBeTruthy();
    expect(validateEmail('alice@domain..com')).toBeTruthy();
    expect(validateEmail('alice@domain.123')).toBeTruthy();
    expect(validateEmail('alice@domain.c')).toBeTruthy();
    expect(validateEmail('alice@site.invalid')).toBeTruthy();
    expect(validateEmail('alice@site.test')).toBeTruthy();
    expect(validateEmail('alice@site.local')).toBeTruthy();
  });

  it('rejects addresses exceeding RFC 5321 length limits', () => {
    const longLocal = 'a'.repeat(65);
    expect(validateEmail(`${longLocal}@example.com`)).toBeTruthy();

    const longEmail = `${'a'.repeat(60)}@${'b'.repeat(200)}.com`;
    expect(validateEmail(longEmail)).toBeTruthy();
  });
});

describe('validateContactForm and sanitization', () => {
  it('validates required lengths and rejects whitespace-padded short inputs', () => {
    const errors = validateContactForm({
      name: '  A  ',
      email: 'bad-email',
      subject: 'Hi',
      message: '   short   ',
    });

    expect(errors.name).toBeTruthy();
    expect(errors.email).toBeTruthy();
    expect(errors.subject).toBeTruthy();
    expect(errors.message).toBeTruthy();
  });

  it('accepts a complete valid contact submission and trims whitespace', () => {
    const raw = {
      name: '  Jane Doe  ',
      email: '  jane@company.org ',
      subject: '  Architecture Consulting  ',
      message: '  Hello Rolan,\nWe need help auditing our encryption relay.  ',
    };

    expect(validateContactForm(raw)).toEqual({});
    expect(sanitizeContactValues(raw)).toEqual({
      name: 'Jane Doe',
      email: 'jane@company.org',
      subject: 'Architecture Consulting',
      message: 'Hello Rolan,\nWe need help auditing our encryption relay.',
    });
  });

  it('strips unsafe control characters while preserving newlines in messages', () => {
    expect(validateField('name', 'Ro\u0000lan')).toBeUndefined();
    const cleaned = sanitizeContactValues({
      name: 'Ro\u0000lan',
      email: 'rolan@company.com',
      subject: 'Test\u0007 Subject',
      message: 'Line 1\nLine 2\u0000',
    });
    expect(cleaned.name).toBe('Rolan');
    expect(cleaned.subject).toBe('Test Subject');
    expect(cleaned.message).toBe('Line 1\nLine 2');
  });
});

describe('buildNetlifyPayload', () => {
  it('produces exact Netlify field names including subject template, message_subject, and bot-field', () => {
    const params = buildNetlifyPayload({
      values: {
        name: ' Jane Doe ',
        email: ' jane@company.org ',
        subject: ' Security Audit ',
        message: ' We would like to discuss a security audit for Q3. ',
      },
      botField: '',
      submittedFrom: 'https://rolan-rnr.netlify.app/contact/',
    });

    expect(params.get('form-name')).toBe(CONTACT_FORM_NAME);
    expect(params.get('bot-field')).toBe('');
    expect(params.get('subject')).toBe(NETLIFY_SUBJECT_TEMPLATE);
    expect(params.get('name')).toBe('Jane Doe');
    expect(params.get('email')).toBe('jane@company.org');
    expect(params.get('message_subject')).toBe('Security Audit');
    expect(params.get('message')).toBe('We would like to discuss a security audit for Q3.');
    expect(params.get('submitted_from')).toBe('https://rolan-rnr.netlify.app/contact/');
  });

  it('forwards populated honeypot value so Netlify drops bot submissions', () => {
    const params = buildNetlifyPayload({
      values: {
        name: 'Spam Bot',
        email: 'bot@spammer.org',
        subject: 'Buy links',
        message: 'Automated spam message content here.',
      },
      botField: 'I am a bot',
    });

    expect(params.get('bot-field')).toBe('I am a bot');
  });
});

describe('duplicate submission and cooldown guards', () => {
  it('enforces cooldown and detects recent duplicate payloads safely', () => {
    const storage = createMemoryStorage();
    const sample = {
      name: 'Jane Doe',
      email: 'jane@company.org',
      subject: 'Project Inquiry',
      message: 'Interested in collaborating on a Rust/Tauri desktop app.',
    };

    const t0 = 1_700_000_000_000;
    expect(getRemainingCooldownMs(storage, t0)).toBe(0);
    expect(isRecentDuplicateSubmission(storage, sample, t0)).toBe(false);

    recordSuccessfulSubmission(storage, sample, t0);

    expect(getRemainingCooldownMs(storage, t0 + 4_000)).toBe(SUBMISSION_COOLDOWN_MS - 4_000);
    expect(getRemainingCooldownMs(storage, t0 + SUBMISSION_COOLDOWN_MS)).toBe(0);
    expect(isRecentDuplicateSubmission(storage, sample, t0 + 20_000)).toBe(true);
    expect(
      isRecentDuplicateSubmission(
        storage,
        { ...sample, message: 'Different follow-up inquiry details here.' },
        t0 + 20_000
      )
    ).toBe(false);
  });
});

describe('submitContactPayload', () => {
  const payload = buildNetlifyPayload({
    values: {
      name: 'Jane Doe',
      email: 'jane@company.org',
      subject: 'Project Inquiry',
      message: 'Hello, I would like to hire you for a project.',
    },
  });

  it('posts URL-encoded payload to "/" and succeeds on 200 OK', async () => {
    const mockFetch = vi.fn(async () => new Response('OK', { status: 200 }));

    const result = await submitContactPayload({
      payload,
      fetchImpl: mockFetch as unknown as typeof fetch,
      isOnline: true,
      fallbackEmail: 'rolanlobo901@gmail.com',
    });

    expect(result).toEqual({ ok: true });
    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(mockFetch).toHaveBeenCalledWith(
      '/',
      expect.objectContaining({
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: payload.toString(),
      })
    );
  });

  it('rejects immediately when offline without calling fetch', async () => {
    const mockFetch = vi.fn();
    const result = await submitContactPayload({
      payload,
      fetchImpl: mockFetch as unknown as typeof fetch,
      isOnline: false,
      simulateLocalSuccess: true,
      fallbackEmail: 'rolanlobo901@gmail.com',
    });

    expect(result.ok).toBe(false);
    if (!result.ok) expect(result.kind).toBe('offline');
    expect(mockFetch).not.toHaveBeenCalled();
  });

  it('handles HTTP 404/500 and redirects to /404.html as failures', async () => {
    const mock404 = vi.fn(async () => new Response('Not Found', { status: 404 }));
    const res404 = await submitContactPayload({
      payload,
      fetchImpl: mock404 as unknown as typeof fetch,
      isOnline: true,
      fallbackEmail: 'rolanlobo901@gmail.com',
    });
    expect(res404.ok).toBe(false);
    if (!res404.ok) {
      expect(res404.kind).toBe('http');
      expect(res404.status).toBe(404);
    }

    const redirected404 = {
      ok: true,
      status: 200,
      redirected: true,
      url: 'https://rolan-rnr.netlify.app/404.html',
    } as Response;
    const mockRedirect = vi.fn(async () => redirected404);
    const resRedirect = await submitContactPayload({
      payload,
      fetchImpl: mockRedirect as unknown as typeof fetch,
      isOnline: true,
      fallbackEmail: 'rolanlobo901@gmail.com',
    });
    expect(resRedirect.ok).toBe(false);
    if (!resRedirect.ok) expect(resRedirect.kind).toBe('http');
  });

  it('handles network rejection and AbortError timeouts gracefully', async () => {
    const mockNetworkErr = vi.fn(async () => {
      throw new TypeError('Failed to fetch');
    });
    const resNetwork = await submitContactPayload({
      payload,
      fetchImpl: mockNetworkErr as unknown as typeof fetch,
      isOnline: true,
      fallbackEmail: 'rolanlobo901@gmail.com',
    });
    expect(resNetwork.ok).toBe(false);
    if (!resNetwork.ok) expect(resNetwork.kind).toBe('network');

    const mockAbort = vi.fn(async (_url: RequestInfo | URL, init?: RequestInit) => {
      return await new Promise<Response>((_resolve, reject) => {
        init?.signal?.addEventListener('abort', () => {
          const err = new Error('The operation was aborted.');
          err.name = 'AbortError';
          reject(err);
        });
      });
    });

    const resTimeout = await submitContactPayload({
      payload,
      fetchImpl: mockAbort as unknown as typeof fetch,
      isOnline: true,
      timeoutMs: 15,
      fallbackEmail: 'rolanlobo901@gmail.com',
    });
    expect(resTimeout.ok).toBe(false);
    if (!resTimeout.ok) expect(resTimeout.kind).toBe('timeout');
  });
});
