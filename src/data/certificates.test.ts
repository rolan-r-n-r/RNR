import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  CERTIFICATE_CATEGORIES,
  certificatesData,
  getCertificateById,
  isApprovedCertificateAsset,
  isSafeVerificationUrl,
} from './certificates';

describe('certificatesData', () => {
  it('uses unique, URL-safe ids in strict priority order', () => {
    const ids = certificatesData.map(cert => cert.id);
    expect(new Set(ids).size).toBe(ids.length);

    for (const id of ids) {
      expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
    }

    expect(ids).toEqual([
      'jpmorgan-software-engineering',
      'tcs-cybersecurity-analyst',
      'aws-solutions-architecture',
      'educative-machine-learning',
      'aws-generative-ai',
      'anthropic-ai-fluency',
      'ibm-introduction-to-llms',
      'deloitte-data-analytics',
      'hp-life-ai-for-business',
    ]);
  });

  it('only uses known categories', () => {
    for (const cert of certificatesData) {
      expect(CERTIFICATE_CATEGORIES).toContain(cert.category);
      if (cert.date) {
        expect(cert.date).toMatch(/^[A-Z][a-z]+ \d{2}, \d{4}$/);
      }
    }
  });

  it('references only existing, approved AVIF files under public/certificates with zero PDFs or stray files', () => {
    const certDir = join(process.cwd(), 'public', 'certificates');
    const publicFiles = readdirSync(certDir).sort();
    const expectedFiles = certificatesData
      .map(cert => cert.previewUrl.replace('/certificates/', ''))
      .sort();

    expect(publicFiles).toEqual(expectedFiles);
    expect(publicFiles.every(file => file.endsWith('.avif'))).toBe(true);

    for (const cert of certificatesData) {
      expect(isApprovedCertificateAsset(cert.previewUrl)).toBe(true);
      expect(existsSync(join(process.cwd(), 'public', cert.previewUrl.slice(1)))).toBe(true);
    }
  });

  it('rejects unknown ids, path traversal attempts, and non-https verification URLs', () => {
    expect(getCertificateById('anthropic-ai-fluency')?.issuer).toBe('Anthropic');
    expect(getCertificateById('../secrets')).toBeNull();
    expect(getCertificateById('unknown')).toBeNull();
    expect(isApprovedCertificateAsset('/certificates/../.env')).toBe(false);

    expect(isSafeVerificationUrl('https://verify.skilljar.com/c/x922qi8m789g')).toBe(true);
    expect(isSafeVerificationUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeVerificationUrl('http://verify.skilljar.com/c/x922qi8m789g')).toBe(false);
  });

  it('only attaches verificationUrl when a genuine HTTPS verification link exists', () => {
    const verified = certificatesData.filter(cert => Boolean(cert.verificationUrl));
    expect(verified.map(cert => cert.id)).toEqual(['anthropic-ai-fluency']);
    for (const cert of verified) {
      expect(isSafeVerificationUrl(cert.verificationUrl)).toBe(true);
    }
  });
});
