export type IssuerKey =
  | 'jpmorgan'
  | 'tata'
  | 'aws'
  | 'anthropic'
  | 'ibm'
  | 'educative'
  | 'deloitte'
  | 'hp';

export type AchievementType =
  | 'Job Simulation'
  | 'Course Completion'
  | 'Learning Achievement';

export type CertificateCategory =
  | 'All'
  | 'Software & Cloud'
  | 'Cybersecurity'
  | 'AI & ML'
  | 'Data & Forensics';

export interface Certificate {
  readonly id: string;
  readonly tier: 1 | 2;
  readonly title: string;
  readonly issuer: string;
  readonly issuerNote?: string;
  readonly issuerKey: IssuerKey;
  readonly achievementType: AchievementType;
  readonly category: Exclude<CertificateCategory, 'All'>;
  readonly date?: string;
  readonly period?: string;
  readonly description: string;
  readonly topics: readonly string[];
  readonly previewUrl: `/certificates/${string}.avif`;
  readonly width: number;
  readonly height: number;
  readonly verificationUrl?: `https://${string}`;
}

export const CERTIFICATE_CATEGORIES: readonly CertificateCategory[] = [
  'All',
  'Software & Cloud',
  'Cybersecurity',
  'AI & ML',
  'Data & Forensics',
] as const;

/**
 * Approved portfolio certificates, ordered by technical relevance across
 * software engineering, cybersecurity, cloud architecture, machine learning,
 * artificial intelligence, and broader technical learning.
 */
export const certificatesData: readonly Certificate[] = [
  {
    id: 'jpmorgan-software-engineering',
    tier: 1,
    title: 'Software Engineering Job Simulation',
    issuer: 'JPMorgan Chase & Co.',
    issuerNote: 'Issued by Forage',
    issuerKey: 'jpmorgan',
    achievementType: 'Job Simulation',
    category: 'Software & Cloud',
    date: 'January 08, 2026',
    period: 'January 2026',
    description:
      'Completed practical backend engineering tasks covering project setup, Kafka integration, H2 integration, and REST API implementation.',
    topics: [
      'Project Setup',
      'Kafka Integration',
      'H2 Integration',
      'REST API Integration',
      'REST API Controller',
    ],
    previewUrl: '/certificates/jpmorgan-software-engineering.avif',
    width: 2339,
    height: 1653,
  },
  {
    id: 'tcs-cybersecurity-analyst',
    tier: 1,
    title: 'Cybersecurity Analyst Job Simulation',
    issuer: 'Tata Consultancy Services (TATA)',
    issuerNote: 'Issued by Forage',
    issuerKey: 'tata',
    achievementType: 'Job Simulation',
    category: 'Cybersecurity',
    date: 'January 08, 2026',
    period: 'January 2025 – January 2026',
    description:
      'Completed cybersecurity-focused tasks covering identity and access management fundamentals, IAM strategy assessment, custom IAM solutions, and platform integration.',
    topics: [
      'IAM Fundamentals',
      'IAM Strategy Assessment',
      'Custom IAM Solutions',
      'Platform Integration',
    ],
    previewUrl: '/certificates/tcs-cybersecurity-analyst.avif',
    width: 2339,
    height: 1653,
  },
  {
    id: 'aws-solutions-architecture',
    tier: 1,
    title: 'Solutions Architecture Job Simulation',
    issuer: 'Amazon Web Services (AWS)',
    issuerNote: 'Issued by Forage',
    issuerKey: 'aws',
    achievementType: 'Job Simulation',
    category: 'Software & Cloud',
    date: 'January 28, 2026',
    period: 'January 2026',
    description:
      'Completed a practical cloud architecture simulation focused on designing a simple, scalable hosting architecture.',
    topics: ['Scalable Hosting Architecture', 'Cloud Architecture'],
    previewUrl: '/certificates/aws-solutions-architecture.avif',
    width: 2339,
    height: 1653,
  },
  {
    id: 'educative-machine-learning',
    tier: 1,
    title: 'Machine Learning with NumPy, pandas, scikit-learn, and More',
    issuer: 'Educative',
    issuerNote: 'Certification ID: 3UTTGNKZDN',
    issuerKey: 'educative',
    achievementType: 'Course Completion',
    category: 'AI & ML',
    date: 'December 17, 2026',
    description:
      'Completed the 15-hour Educative course covering machine learning workflows using NumPy, pandas, and scikit-learn.',
    topics: ['Machine Learning', 'NumPy', 'pandas', 'scikit-learn'],
    previewUrl: '/certificates/educative-machine-learning.avif',
    width: 2400,
    height: 1600,
  },
  {
    id: 'aws-generative-ai',
    tier: 1,
    title: 'Introduction to Generative AI — Art of the Possible',
    issuer: 'AWS Training & Certification',
    issuerKey: 'aws',
    achievementType: 'Course Completion',
    category: 'AI & ML',
    date: 'October 09, 2025',
    description:
      'Completed AWS Training & Certification coursework introducing generative AI concepts and practical applications.',
    topics: ['Generative AI', 'AI Concepts', 'Practical Applications'],
    previewUrl: '/certificates/aws-generative-ai.avif',
    width: 2200,
    height: 1700,
  },
  {
    id: 'anthropic-ai-fluency',
    tier: 1,
    title: 'AI Fluency: AI Capabilities & Limitations',
    issuer: 'Anthropic',
    issuerKey: 'anthropic',
    achievementType: 'Course Completion',
    category: 'AI & ML',
    description:
      'Completed Anthropic’s AI Fluency certificate examining core AI system capabilities, practical boundaries, and model limitations.',
    topics: ['AI Capabilities', 'AI Limitations', 'AI Fluency'],
    previewUrl: '/certificates/anthropic-ai-fluency.avif',
    width: 2200,
    height: 1700,
    verificationUrl: 'https://verify.skilljar.com/c/x922qi8m789g',
  },
  {
    id: 'ibm-introduction-to-llms',
    tier: 1,
    title: 'Introduction to Large Language Models',
    issuer: 'IBM SkillsBuild',
    issuerKey: 'ibm',
    achievementType: 'Learning Achievement',
    category: 'AI & ML',
    description:
      'Completed foundational learning on large language models, exploring their core concepts and underlying principles.',
    topics: ['Large Language Models', 'Foundational AI'],
    previewUrl: '/certificates/ibm-introduction-to-llms.avif',
    width: 2000,
    height: 2000,
  },
  {
    id: 'deloitte-data-analytics',
    tier: 2,
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte',
    issuerNote: 'Issued by Forage',
    issuerKey: 'deloitte',
    achievementType: 'Job Simulation',
    category: 'Data & Forensics',
    date: 'June 20, 2026',
    period: 'June 2026',
    description:
      'Completed practical tasks in data analysis and forensic technology through Deloitte’s simulation program.',
    topics: ['Data Analysis', 'Forensic Technology'],
    previewUrl: '/certificates/deloitte-data-analytics.avif',
    width: 2339,
    height: 1653,
  },
  {
    id: 'hp-life-ai-for-business',
    tier: 2,
    title: 'AI for Business Professionals',
    issuer: 'HP LIFE · HP Foundation',
    issuerKey: 'hp',
    achievementType: 'Course Completion',
    category: 'AI & ML',
    date: 'October 10, 2025',
    description:
      'Completed the HP LIFE online course covering standalone vs. integrated AI tools, effective prompt crafting, and ethical AI use.',
    topics: ['AI Tools', 'Prompt Crafting', 'Ethical AI Use'],
    previewUrl: '/certificates/hp-life-ai-business.avif',
    width: 2339,
    height: 1653,
  },
];

const CERTIFICATES_BY_ID = new Map<string, Certificate>(
  certificatesData.map(cert => [cert.id, cert])
);

const APPROVED_ASSET_PATHS = new Set<string>(
  certificatesData.map(cert => cert.previewUrl)
);

/** Look up an approved certificate by ID; rejects unknown or unsafe identifiers. */
export function getCertificateById(id: string | null | undefined): Certificate | null {
  if (!id || !/^[a-z0-9-]+$/.test(id)) return null;
  return CERTIFICATES_BY_ID.get(id) ?? null;
}

/** Validate that a certificate asset path belongs to the approved public allowlist. */
export function isApprovedCertificateAsset(assetPath: string): boolean {
  return APPROVED_ASSET_PATHS.has(assetPath);
}

/** Validate external verification URLs strictly to HTTPS origins. */
export function isSafeVerificationUrl(url: string | undefined): url is string {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}
