import { describe, expect, it } from 'vitest';
import { formatPostDate, getDevtoCoverUrl } from './devto';

describe('formatPostDate', () => {
  it('formats an ISO timestamp as a short English date', () => {
    expect(formatPostDate('2026-08-15T10:30:00Z')).toBe('Aug 15, 2026');
  });

  it('keeps a date-only value on the same calendar day', () => {
    expect(formatPostDate('2026-01-02')).toBe('Jan 2, 2026');
  });
});

describe('getDevtoCoverUrl', () => {
  it('rewrites media2.dev.to dynamic dimensions to fit compact thumbnails', () => {
    const src =
      'https://media2.dev.to/dynamic/image/width=1000,height=420,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fexample.com%2Fa.png';
    expect(getDevtoCoverUrl(src, 288, 120)).toBe(
      'https://media2.dev.to/dynamic/image/width=288,height=120,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fexample.com%2Fa.png',
    );
  });

  it('returns non-matching URLs unchanged', () => {
    expect(getDevtoCoverUrl('https://example.com/cover.png', 288, 120)).toBe(
      'https://example.com/cover.png',
    );
  });
});
