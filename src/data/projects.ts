
const originals = import.meta.glob<string>('../assets/images/*.avif', {
  eager: true,
  query: '?url',
  import: 'default',
});
const variants400 = import.meta.glob<string>('../assets/images/*-400w.avif', {
  eager: true,
  query: '?url',
  import: 'default',
});
const variants800 = import.meta.glob<string>('../assets/images/*-800w.avif', {
  eager: true,
  query: '?url',
  import: 'default',
});

/* Resolves an image by filename and pairs it with the generated 400w/800w
   variants. Keeps the responsive sources next to the data that owns them. */
function projectImage(file: string): { src: string; srcSet?: string } {
  const src = originals[`../assets/images/${file}`];
  if (!src) throw new Error(`Unknown project image: ${file}`);

  const stem = file.replace(/\.avif$/, '');
  const srcSet = [
    variants400[`../assets/images/${stem}-400w.avif`] && `${variants400[`../assets/images/${stem}-400w.avif`]} 400w`,
    variants800[`../assets/images/${stem}-800w.avif`] && `${variants800[`../assets/images/${stem}-800w.avif`]} 800w`,
  ].filter(Boolean).join(', ');

  return { src, srcSet: srcSet || undefined };
}

const buildWise = projectImage('buildwise-ai-logo-banner.avif');
const invisioVaultDesktop = projectImage('InvisioVault_Suit.avif');
const invisioVaultWeb = projectImage('InvisioVault_Logo.avif');
const barLogo = projectImage('BAR_logo.avif');
const barWeb = projectImage('BAR_web.avif');
const sortify = projectImage('Sortify.avif');
const ytDownloader = projectImage('YT.avif');
const linkNest = projectImage('LN.avif');
const contactManager = projectImage('Contact_Manager.avif');
const netPlus = projectImage('NetPlus.avif');
const ytDownloaderDesktop = projectImage('YT_Downloader.avif');

export type HighlightIconKey =
  | 'shield'
  | 'layers'
  | 'file'
  | 'terminal'
  | 'search'
  | 'zap'
  | 'globe'
  | 'check'
  | 'smartphone';

export interface ProjectHighlight {
  title: string;
  description: string;
  icon: HighlightIconKey;
}

export interface ProjectOutcomeMetric {
  value: string;
  label: string;
}

export interface ProjectCaseStudyMeta {
  role: string;
  platform: string;
  delivery: string;
}

export interface ProjectOverviewBreakdown {
  whatItDoes: string;
  primaryFunctionality: string;
  targetUsers: string;
  differentiator: string;
}

export interface Project {
  /* Stable key for React and links — not an ordering hint. */
  id: number;
  /* URL segment for the case-study page (/projects/<slug>/). */
  slug: string;
  title: string;
  category: string;
  description: string;
  /** Dedicated <=60-char SEO title for <title> and OG/Twitter cards. */
  seoTitle?: string;
  /** Dedicated 130-160 char meta description without mid-sentence truncation. */
  seoDescription?: string;
  longDescription: string;
  caseStudy: {
    problem: string;
    solution: string;
    impact: string;
    learnings: string;
  };
  meta?: ProjectCaseStudyMeta;
  overview?: ProjectOverviewBreakdown;
  highlights?: ProjectHighlight[];
  outcomes?: ProjectOutcomeMetric[];
  learningsList?: string[];
  technologies: string[];
  github: string;
  download?: string;
  liveDemo?: string;
  /** Companion Dev.to article linked from the case study. */
  articleUrl?: string;
  articleTitle?: string;
  featured: boolean;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  /* Generated 400w/800w sources paired with the full-size fallback. */
  imageSrcSet?: string;
  /* How the image fills its frame. Defaults to 'cover' (screenshots); use
     'contain' for wide logo lockups that must not be cropped. */
  imageFit?: 'cover' | 'contain';
}

export const projectsData: Project[] = [
  {
    id: 13,
    slug: 'buildwise-ai',
    title: 'BuildWise AI',
    category: 'Web Application',
    seoTitle: 'BuildWise AI Case Study — AI Site Planning | Rolan Lobo',
    seoDescription: 'Live geo-based site feasibility web app built with React, FastAPI, and MapLibre GL: MCDA scoring, IS 1893 stress, CPWD costs, and vector PDF blueprints.',
    description: 'Drop a pin anywhere and get a full civil-engineering feasibility report in seconds — MCDA land suitability, IS 1893 seismic and flood stress, CPWD cost benchmarks, Vastu orientation, and a generated architectural blueprint, compiled into a print-grade PDF dossier.',
    longDescription: 'BuildWise AI turns a single map pin into a complete construction plan. Pick any plot via MapLibre click, address geosearch, or WGS84 coordinates, and the FastAPI backend runs a deterministic civil core against CPWD DSR benchmarks, IS 1893 seismic zoning, and NBC 2016 rules — then layers Groq/Gemini reasoning on top, with a zero-key offline fallback when no model is configured.\n\nA dissection-based spatial CSP solver generates floor plans from an architect placement knowledge base and non-negotiable topological invariants, rendered as an interactive SVG blueprint. Every analysis compiles into a ReportLab vector PDF dossier with an executive scorecard, a 174mm blueprint, and a room schedule.\n\nPowered by public geospatial datasets and free-tier map/weather APIs — OpenFreeMap, Esri World Imagery, OpenTopoMap, USGS, Open-Meteo, and Copernicus Sentinel-2 — without requiring paid API keys for the documented configuration.',
    caseStudy: {
      problem: 'Site feasibility is slow, expensive, and fragmented. Before buying land, a builder has to commission separate surveys for land suitability, flood risk, seismic zoning, budget, and orientation — each with its own consultant, timeline, and invoice. Small developers and self-builders usually skip the analysis entirely and discover the problems after purchase.',
      solution: 'Built a geo-based planning platform that runs the whole feasibility stack from one map pin: MCDA land-suitability scoring, IS 1893 seismic and flood stress, CPWD cost estimation, Vastu orientation, and a CSP-solved generative floor plan. A deterministic civil core keeps the maths auditable, while Groq/Gemini adapters add reasoning with a zero-key offline fallback.',
      impact: 'Frontend live at buildwise-studio.vercel.app with a FastAPI backend configured for Render deployment. Produces a print-grade PDF dossier — executive scorecard, vector blueprint, and room schedule — in seconds using public geospatial data and free-tier APIs with an offline LLM fallback. Validated by a 236-test backend suite, a 145-test placement regression suite, and a 9-viewport Puppeteer UI audit.',
      learnings: 'Constraint solving is where architectural plausibility lives or dies — early layouts were geometrically valid but unlivable until topological invariants (door adjacency, wet-zone grouping, daylight access) became hard constraints rather than heuristics. Also learned to keep the deterministic civil core strictly separate from the LLM layer: numbers must never come from a model. Would add per-region building-code profiles next so the engine is not tied to Indian standards.',
    },
    meta: {
      role: 'Creator & Full-Stack Engineer',
      platform: 'Web Application',
      delivery: 'Cloud-Hosted Web App · Vercel & Render · MIT',
    },
    overview: {
      whatItDoes: 'Turns a single map pin into a civil-engineering site feasibility report and generated architectural floor plan.',
      primaryFunctionality: 'MCDA suitability scoring, IS 1893 seismic/flood stress, CPWD cost benchmarks, Vastu orientation, CSP blueprint solver, and ReportLab PDF export.',
      targetUsers: 'Self-builders, small developers, and property buyers evaluating plots prior to purchase.',
      differentiator: 'Auditable deterministic civil core paired with Groq/Gemini reasoning, a zero-key offline fallback, and zero paid APIs.',
    },
    highlights: [
      {
        title: 'Deterministic Civil Core',
        description: 'Computes CPWD DSR benchmarks, IS 1893 seismic zoning, and NBC 2016 checks independently of the LLM layer.',
        icon: 'layers',
      },
      {
        title: 'Spatial CSP Blueprint Solver',
        description: 'Dissection-based solver enforces door adjacency, wet-zone grouping, and daylight invariants into an interactive SVG plan.',
        icon: 'zap',
      },
      {
        title: 'Open Geospatial Pipeline',
        description: 'Supports MapLibre click, geosearch, or WGS84 coordinates using OpenFreeMap, Esri, USGS, Open-Meteo, and Sentinel-2.',
        icon: 'search',
      },
      {
        title: 'Vector PDF Dossier Export',
        description: 'Compiles an executive scorecard, 174mm vector blueprint, and room schedule into a print-grade ReportLab PDF.',
        icon: 'file',
      },
    ],
    outcomes: [
      { value: '236', label: 'Backend suite tests' },
      { value: '145', label: 'Placement regression tests' },
      { value: '9 viewports', label: 'Puppeteer UI audit' },
      { value: '6 sources', label: 'Geospatial data pipeline' },
    ],
    learningsList: [
      'Topological invariants (door adjacency, wet-zone grouping, daylight access) must be hard constraints rather than heuristics for livable layouts.',
      'Keeping the deterministic civil core strictly isolated from LLMs ensures engineering figures never originate from a language model.',
      'Next step: add per-region building-code profiles beyond Indian standards.',
    ],
    technologies: ['React 19', 'TypeScript', 'FastAPI', 'Python', 'MapLibre GL', 'Groq', 'Gemini', 'ReportLab'],
    github: 'https://github.com/rolan-r-n-r/BuildWise_AI',
    liveDemo: 'https://buildwise-studio.vercel.app/',
    articleUrl: 'https://dev.to/rolan_r_n_r/i-built-an-ai-architectural-blueprint-civil-feasibility-engine-with-0-paid-apis-heres-how-2gal',
    articleTitle: "I Built an AI Architectural Blueprint & Civil Feasibility Engine with $0 Paid APIs (Here's How)",
    featured: true,
    image: buildWise.src,
    imageWidth: 960,
    imageHeight: 480,
    imageSrcSet: buildWise.srcSet,
    imageFit: 'contain',
  },
  {
    id: 1,
    slug: 'invisiovault-r',
    title: 'InvisioVault_R',
    category: 'Desktop Application',
    seoTitle: 'InvisioVault_R — AES-256 Steganography App | Rolan Lobo',
    seoDescription: 'MIT-licensed Windows desktop app hiding files inside PNG and JPG images with AES-256 encryption and LSB steganography. Offline-first with zero cloud dependency.',
    description: 'Hides any file — documents, videos, entire folders — inside ordinary PNG or JPG images using AES-256 encryption and LSB steganography. Preserves carrier visual fidelity with zero cloud dependency. Free, MIT-licensed Windows desktop app.',
    longDescription: 'InvisioVault_R hides any file — documents, videos, or entire folders — inside ordinary PNG, JPG, or BMP images using AES-256 encryption and LSB steganography. Preserves carrier image visual appearance while keeping all processing strictly local — no cloud upload, no account, no network trace.\n\nBuilt when I realised no free, trustworthy tool existed for this exact problem. Features batch processing for multiple files, password-protected extraction, and a clean GUI accessible to non-technical users.\n\nBuilt with Python and the Cryptography library under the MIT licence. Local desktop counterpart to InvisioVault — Web, built for strictly offline workflows.',
    caseStudy: {
      problem: 'Users needed a reliable way to share or store sensitive files without exposing their existence. Conventional encryption makes files obviously suspicious to observers — a locked container announces that something is hidden.',
      solution: 'Built a desktop steganography tool combining AES-256 encryption with LSB image embedding, so secret files are hidden inside ordinary-looking images with no visible distortion. Batch processing and a clean GUI make it accessible to non-technical users.',
      impact: 'Available on GitHub Releases under the MIT licence. Performs all encryption and pixel embedding locally with zero cloud dependency or server exposure.',
      learnings: 'Alpha versions used simple XOR — the jump to AES-256 revealed how much key-derivation matters. Would add PBKDF2 stretching from day one next time, and include automated integration tests for the steganography pipeline.',
    },
    meta: {
      role: 'Creator & Engineer',
      platform: 'Windows Desktop',
      delivery: 'Local Desktop Application · GitHub Releases · MIT',
    },
    overview: {
      whatItDoes: 'Hides documents, videos, and entire folders inside ordinary PNG, JPG, or BMP images.',
      primaryFunctionality: 'AES-256 encryption, LSB image steganography, batch file embedding, and password-protected extraction.',
      targetUsers: 'Users seeking plausible deniability when storing or sharing sensitive files without technical complexity.',
      differentiator: 'Preserves carrier visual fidelity and runs 100% offline with no cloud uploads or accounts.',
    },
    highlights: [
      {
        title: 'AES-256 + LSB Embedding',
        description: 'Encrypts payloads with Python Cryptography AES-256 before embedding bits across carrier image pixels.',
        icon: 'shield',
      },
      {
        title: 'Any File or Folder Payload',
        description: 'Hides documents, videos, or entire directories inside PNG, JPG, or BMP images without visible distortion.',
        icon: 'file',
      },
      {
        title: 'Batch GUI Workflow',
        description: 'Provides batch processing and password-protected extraction accessible to non-technical desktop users.',
        icon: 'zap',
      },
      {
        title: 'Zero Cloud Dependency',
        description: 'Performs all encoding and decoding locally with no accounts, servers, or network transfers.',
        icon: 'check',
      },
    ],
    outcomes: [
      { value: 'AES-256', label: 'Payload encryption' },
      { value: '100% Offline', label: 'Local-only execution' },
      { value: 'MIT Licensed', label: 'Open-source desktop app' },
    ],
    learningsList: [
      'Moving from alpha XOR obfuscation to AES-256 underscored the importance of proper key derivation.',
      'Would adopt PBKDF2 key stretching from day one and add automated integration tests across the steganography pipeline.',
    ],
    technologies: ['Python', 'Pillow (PIL)', 'AES-256', 'Cryptography', 'Steganography'],
    github: 'https://github.com/rolan-r-n-r/InvisioVault_R',
    download: 'https://github.com/rolan-r-n-r/InvisioVault_R/releases/',
    articleUrl: 'https://dev.to/rolan_r_n_r/stop-writing-pixel-1-bit-building-a-matrix-coset-feistel-steganography-engine-in-python-4n41',
    articleTitle: "Stop Writing 'pixel & ~1 | bit': Building a Matrix-Coset Feistel Steganography Engine in Python",
    featured: true,
    image: invisioVaultDesktop.src,
    imageWidth: 960,
    imageHeight: 639,
    imageSrcSet: invisioVaultDesktop.srcSet,
  },
  {
    id: 4,
    slug: 'invisiovault-web',
    title: 'InvisioVault — Web',
    category: 'Web Application',
    seoTitle: 'InvisioVault Web — Steganography & Polyglots | Rolan Lobo',
    seoDescription: 'Browser-based steganography and polyglot file tool built with React and Flask. Embed hidden payloads server-side or craft dual-format PNG/ZIP files.',
    description: 'Browser-based steganography and polyglot file tool powered by React and a Flask backend. Embed hidden payloads inside images server-side, or generate dual-format polyglot files — a PNG that is simultaneously a valid ZIP. No installation. Works on any device.',
    longDescription: 'InvisioVault Web is the browser-based counterpart to InvisioVault_R, trading strictly local execution for zero-install browser access and polyglot generation. Built with a React frontend (Vercel) and a Flask backend (Render), it offers two server-side capabilities: steganographic embedding inside carrier images and a polyglot file engine that concatenates binary headers to produce files valid in two formats simultaneously (e.g., a PNG that is also a ZIP archive).\n\nEncryption (PBKDF2-HMAC-SHA256 + Fernet) and steganographic processing run server-side on the Flask API rather than in browser memory; client-side Web Crypto encryption is planned to eliminate server plaintext visibility.',
    caseStudy: {
      problem: 'The desktop InvisioVault_R required installation and was Windows-only. Users needed a browser-based version that works everywhere — and the ability to create polyglot files (e.g., a PNG that is simultaneously a valid ZIP).',
      solution: 'Built a full-stack web app with a React frontend and Flask backend (Vercel + Render). The polyglot engine concatenates binary file headers to create dual-format files, while the steganography and encryption engines run server-side on Flask.',
      impact: 'Live at invisio-vault.vercel.app — accessible from any browser without installation. Unifies steganography and dual-format polyglot generation behind a React + Flask REST API.',
      learnings: 'Handling binary Blob uploads through a REST API was trickier than expected — learned to use multipart/form-data correctly. Because encryption and embedding currently run on the Flask server, adding browser-side Web Crypto API encryption next would prevent the server from ever seeing plaintext files.',
    },
    meta: {
      role: 'Creator & Full-Stack Engineer',
      platform: 'Web Application',
      delivery: 'Cloud-Hosted Web App · Vercel & Render · MIT',
    },
    overview: {
      whatItDoes: 'Brings image steganography and dual-format polyglot file creation to any web browser.',
      primaryFunctionality: 'Server-side Flask steganographic embedding and encryption alongside binary-header concatenation for valid dual-format PNG/ZIP files.',
      targetUsers: 'Cross-platform users needing steganography or polyglot files without installing Windows desktop software.',
      differentiator: 'Combines both steganography and polyglot file generation in a single zero-install React + Flask interface.',
    },
    highlights: [
      {
        title: 'Dual-Format Polyglot Engine',
        description: 'Concatenates binary file headers so a single file validates as both an ordinary PNG and a ZIP archive.',
        icon: 'layers',
      },
      {
        title: 'Server-Side Stego & Encryption',
        description: 'Flask backend handles payload encryption (PBKDF2 + Fernet) and pixel-level embedding server-side.',
        icon: 'shield',
      },
      {
        title: 'Zero-Install Browser Access',
        description: 'React frontend hosted on Vercel paired with a Render-hosted Flask API so any device with a browser can run it.',
        icon: 'globe',
      },
      {
        title: 'Binary Blob REST Pipeline',
        description: 'Streams binary file uploads and generated outputs reliably over multipart/form-data.',
        icon: 'terminal',
      },
    ],
    outcomes: [
      { value: '2 Engines', label: 'Stego + Polyglot in one UI' },
      { value: 'Zero Install', label: 'Works on any browser' },
      { value: 'Live App', label: 'invisio-vault.vercel.app' },
    ],
    learningsList: [
      'Transferring binary Blob payloads cleanly through a REST API required disciplined multipart/form-data handling.',
      'Moving encryption client-side via the Web Crypto API would prevent the Flask backend from ever seeing plaintext files.',
    ],
    technologies: ['React', 'Flask', 'Python', 'Steganography', 'PBKDF2', 'Polyglot Files'],
    github: 'https://github.com/rolan-r-n-r/InvisioVault',
    liveDemo: 'https://invisio-vault.vercel.app/',
    articleUrl: 'https://dev.to/rolan_r_n_r/the-polyglot-paradox-how-i-made-a-normal-image-extract-as-a-secret-zip-archive-3kdf',
    articleTitle: 'The Polyglot Paradox: How I Made a Normal Image Extract as a Secret ZIP Archive',
    featured: true,
    image: invisioVaultWeb.src,
    imageWidth: 1536,
    imageHeight: 1024,
    imageSrcSet: invisioVaultWeb.srcSet,
  },
  {
    id: 2,
    slug: 'bar-desktop',
    title: 'BAR — Desktop',
    category: 'Desktop Application',
    seoTitle: 'BAR Desktop — Offline Self-Destructing Vault | Rolan Lobo',
    seoDescription: 'Offline Python and PyQt5 desktop app for confidential documents using AES-256-GCM encryption, PBKDF2 key derivation, and timed local self-destruction.',
    description: 'Offline desktop app for professionals handling time-sensitive confidential documents. AES-256-GCM encryption + PBKDF2 key derivation + timed self-destruct. No installation, no cloud, no trace.',
    longDescription: 'BAR (Burn After Reading) is a fully offline desktop application built for journalists, legal professionals, and anyone who needs to store or share a secret that expires.\n\nFiles are encrypted with AES-256-GCM and a PBKDF2-derived key. Each file can be set to self-destruct after a configurable time limit — after which the content is overwritten and deleted. No cloud component, no network calls, no installation required (ships as a standalone .exe). Local desktop counterpart to BAR — Web.\n\nBuilt with Python and PyQt5 under GPL-3.0. All cryptographic operations run locally.',
    caseStudy: {
      problem: 'Journalists and lawyers handle time-critical confidential documents that should be automatically expired and removed after reading. No user-friendly offline tool existed that combined strong local encryption with timed overwrite-and-deletion.',
      solution: 'Architected a fully offline PyQt5 desktop app with AES-256-GCM encryption, PBKDF2 key derivation, and a timed overwrite-and-delete mechanism. All cryptographic operations run entirely on the local machine with zero network calls.',
      impact: 'Available as a standalone .exe requiring no installation under GPL-3.0. Achieves a strictly local execution architecture — data never leaves the local machine at any point in its lifecycle.',
      learnings: 'Secure deletion on SSDs is harder than HDDs due to wear-levelling. Future version would overwrite file contents multiple times before unlinking. Also learned the value of threat-modelling before writing a single line of crypto code.',
    },
    meta: {
      role: 'Creator & Engineer',
      platform: 'Windows Desktop',
      delivery: 'Local Desktop Application · Standalone .exe · GPL-3.0',
    },
    overview: {
      whatItDoes: 'Encrypts time-sensitive confidential files locally and destroys them automatically after a timer expires.',
      primaryFunctionality: 'AES-256-GCM authenticated encryption, PBKDF2 key derivation, and timed overwrite-and-delete execution.',
      targetUsers: 'Journalists, legal professionals, and anyone sharing expiring confidential documents offline.',
      differentiator: 'Ships as a standalone zero-install Windows executable with zero network calls or cloud footprint.',
    },
    highlights: [
      {
        title: 'AES-256-GCM & PBKDF2',
        description: 'Uses authenticated AES-256-GCM encryption paired with PBKDF2-derived keys directly on local disk.',
        icon: 'shield',
      },
      {
        title: 'Timed Self-Destruct',
        description: 'Configurable expiration overwrites and deletes protected contents once the reading window closes.',
        icon: 'zap',
      },
      {
        title: 'Standalone Portable .exe',
        description: 'Built with Python and PyQt5 and distributed as a single executable with no installer required.',
        icon: 'file',
      },
      {
        title: 'Zero Network Footprint',
        description: 'Runs every cryptographic step offline so sensitive documents never leave the local machine.',
        icon: 'terminal',
      },
    ],
    outcomes: [
      { value: 'AES-256-GCM', label: 'Authenticated crypto' },
      { value: 'Portable .exe', label: 'Zero installation' },
      { value: 'Zero-Cloud', label: 'No network calls' },
    ],
    learningsList: [
      'SSD wear-levelling makes secure deletion subtler than on HDDs; multi-pass content overwrites before unlinking help mitigate remnants.',
      'Threat-modelling up front prevents costly cryptographic design mistakes.',
    ],
    technologies: ['Python', 'PyQt5', 'AES-256-GCM', 'PBKDF2', 'Cryptography'],
    github: 'https://github.com/rolan-r-n-r/BAR',
    download: 'https://github.com/rolan-r-n-r/BAR/releases/download/v1.0/BAR.exe',
    articleUrl: 'https://dev.to/rolan_r_n_r/burn-after-reading-because-sometimes-files-shouldnt-live-forever-581c',
    articleTitle: 'Burn After Reading — Because Sometimes, Files Shouldn’t Live Forever',
    featured: true,
    image: barLogo.src,
    imageWidth: 960,
    imageHeight: 639,
    imageSrcSet: barLogo.srcSet,
  },
  {
    id: 10,
    slug: 'bar-web',
    title: 'BAR — Web',
    category: 'Web Application',
    seoTitle: 'BAR Web — Zero-Knowledge Encrypted Sharing | Rolan Lobo',
    seoDescription: 'E2E encrypted ephemeral chat and self-destructing file sharing built with client-side AES-256, ECDH key exchange, WebSockets, and zero-knowledge design.',
    description: "A privacy-first web platform for encrypted self-destructing file sharing and end-to-end encrypted ephemeral chat. Files self-destruct on a timer or after a set number of views. What you share stays yours — until it's gone.",
    longDescription: "Most platforms treat your data like a permanent record. BAR treats it like a secret.\n\nBurn After Reading is a full-stack web application I built to solve a real gap: people needed a way to share sensitive files and have real-time private conversations without leaving a permanent digital footprint. It serves as the cloud-hosted web counterpart to BAR — Desktop.\n\nFiles are encrypted before they hit the server. Each file can be configured to self-destruct after a time limit or a set number of views. The Burn Chat feature provides end-to-end encrypted real-time messaging that automatically disappears — powered by ECDH key exchange and AES-GCM, so the server never holds readable content.\n\nThe architecture is built on zero-knowledge principles: even I can't read what users share. OTP verification, webhook support, brute-force protection, and secure session handling are all baked in from day one — not bolted on as an afterthought.",
    caseStudy: {
      problem: "Traditional file-sharing and messaging platforms keep your data long after you're done with it. Passwords, contracts, and sensitive conversations sit on servers with no expiry. Users have no real control over who accesses their content or for how long — creating serious privacy and compliance risks.",
      solution: "Built a zero-knowledge web platform where files are encrypted client-side before upload. Each share is given a configurable TTL (time-to-live) or view count limit, after which the content is permanently destroyed. Burn Chat adds real-time E2E encrypted messaging via WebSockets using ECDH key exchange, so the server acts as a relay — never as a reader.",
      impact: 'Demonstrates practical application of modern cryptography in a user-facing product. Implements AES-256 encryption, ECDH key exchange, OTP verification, secure session handling, webhook support, and automated content destruction — while keeping the UI approachable for non-technical users.',
      learnings: "Zero-knowledge architecture forces you to think differently about state. The server can't help you debug what it can't read. Learned to design thorough client-side logging and error boundaries early. ECDH key exchange for browser-based E2E encryption was the most technically demanding piece — the Web Crypto API is powerful but unforgiving. Would add per-file key rotation in the next iteration.",
    },
    meta: {
      role: 'Creator & Full-Stack Engineer',
      platform: 'Web Application',
      delivery: 'Cloud-Hosted Web App · Live on Vercel · MIT',
    },
    overview: {
      whatItDoes: 'Delivers zero-knowledge self-destructing file sharing and end-to-end encrypted ephemeral chat in the browser.',
      primaryFunctionality: 'Client-side AES-256 file encryption with TTL or view-count expiry, plus WebSocket Burn Chat via ECDH and AES-GCM.',
      targetUsers: 'People sharing passwords, contracts, or private conversations without leaving a permanent server footprint.',
      differentiator: 'True zero-knowledge architecture where the server acts strictly as a blind relay and never holds readable content.',
    },
    highlights: [
      {
        title: 'Client-Side AES-256 & ECDH',
        description: 'Encrypts files before upload and negotiates Burn Chat session keys in-browser via ECDH and AES-GCM.',
        icon: 'shield',
      },
      {
        title: 'TTL & View-Count Expiry',
        description: 'Permanently destroys shared files automatically once a timer or configured view limit is reached.',
        icon: 'zap',
      },
      {
        title: 'WebSocket Ephemeral Relay',
        description: 'Streams real-time encrypted chat messages through a server relay that never sees plaintext.',
        icon: 'terminal',
      },
      {
        title: 'OTP, Webhooks & Hardened Auth',
        description: 'Integrates OTP verification, brute-force protection, webhook notifications, and secure session handling.',
        icon: 'check',
      },
    ],
    outcomes: [
      { value: 'Zero-Knowledge', label: 'Client-side encryption' },
      { value: 'ECDH + AES-GCM', label: 'E2E WebSocket chat' },
      { value: 'Live App', label: 'bar-rnr.vercel.app' },
    ],
    learningsList: [
      'Zero-knowledge servers cannot help debug unreadable state — thorough client-side logging and error boundaries must be designed early.',
      'Browser-based ECDH via the Web Crypto API is unforgiving; per-file key rotation is planned next.',
    ],
    technologies: ['React', 'Python', 'WebSockets', 'AES-256', 'ECDH', 'Zero-Knowledge', 'OTP', 'Webhooks'],
    github: 'https://github.com/rolan-r-n-r/BAR_RYY',
    liveDemo: 'https://bar-rnr.vercel.app/',
    articleUrl: 'https://dev.to/rolan_r_n_r/i-built-a-chat-app-that-deletes-itself-because-i-was-bored-at-2am-e9g',
    articleTitle: 'I Built a Chat App That Deletes Itself (Because I Was Bored at 2am)',
    featured: true,
    image: barWeb.src,
    imageWidth: 960,
    imageHeight: 960,
    imageSrcSet: barWeb.srcSet,
  },
  {
    id: 3,
    slug: 'sortify',
    title: 'Sortify',
    category: 'Desktop Application',
    seoTitle: 'Sortify — Automated Windows File Organizer | Rolan Lobo',
    seoDescription: 'Rule-based Windows desktop file organizer built in Python with automatic categorization, duplicate detection, and undo support for cluttered download folders.',
    description: 'Automatic file organizer and manager for Windows. Smart desktop software that sorts and organizes files by type, date, and format. Clean cluttered folders instantly with one-click file organization.',
    longDescription: 'Sortify is an intelligent automatic file organization software that transforms chaotic folders into perfectly organized file systems. This smart Windows desktop application automatically sorts files by type (documents, images, videos, music), date, size, and custom categories.\n\nPerfect for professionals, students, and anyone struggling with messy downloads folders or disorganized file systems. Features include: one-click automatic sorting, custom organization rules, batch file processing, duplicate file detection, safe file handling with undo support, and lightning-fast performance.\n\nWhether you have thousands of downloads, photos, or documents, Sortify cleans and organizes everything in seconds.',
    caseStudy: {
      problem: 'Most Windows users accumulate chaotic downloads folders with thousands of unsorted files across dozens of types. Manual organisation is tedious and error-prone.',
      solution: "Built a rule-based automatic organiser using Python's os and shutil modules. Files are categorised by extension, then moved into clearly named sub-folders. Includes duplicate detection and one-click undo.",
      impact: 'Released as a Windows Installer (.exe) under the MIT licence. Sorts 1,000+ files in under 3 seconds in local benchmarks with one-click reversible undo.',
      learnings: 'Edge cases (files with no extension, locked files, symlinks) caused early-version crashes. Learned to wrap all I/O in try/except and to validate paths before any operation. Would add a dry-run preview mode in v2.',
    },
    meta: {
      role: 'Creator & Engineer',
      platform: 'Windows Desktop',
      delivery: 'Local Desktop Application · Windows Installer (.exe) · MIT',
    },
    overview: {
      whatItDoes: 'Automatically sorts cluttered Windows directories into structured subfolders in one click.',
      primaryFunctionality: 'Rule-based organization by type, date, and size, batch processing, duplicate detection, and undo support.',
      targetUsers: 'Students, freelancers, and professionals managing messy downloads, photos, or asset libraries.',
      differentiator: 'Benchmarked sorting 1,000+ files in under 3 seconds with duplicate detection and safe one-click undo.',
    },
    highlights: [
      {
        title: 'High-Speed Sorting Engine',
        description: 'Organizes documents, images, videos, and music into clear subfolders using Python os and shutil.',
        icon: 'zap',
      },
      {
        title: 'Custom Rules & Batch Runs',
        description: 'Supports sorting by extension, date, size, and user-defined categories across large directories.',
        icon: 'layers',
      },
      {
        title: 'Duplicate File Detection',
        description: 'Identifies duplicate files during cleanup to keep asset folders tidy without manual inspection.',
        icon: 'search',
      },
      {
        title: 'Safe Handling & Undo',
        description: 'Validates paths, guards I/O operations, and provides one-click undo to reverse moves safely.',
        icon: 'check',
      },
    ],
    outcomes: [
      { value: '1,000+ files', label: 'Sorted in under 3s' },
      { value: 'Windows .exe', label: 'Packaged installer' },
      { value: '1-Click Undo', label: 'Reversible file moves' },
    ],
    learningsList: [
      'Filesystem edge cases (extensionless files, locked handles, symlinks) require wrapping I/O in try/except and validating paths upfront.',
      'A dry-run preview mode is planned for v2 so users can inspect changes before moving files.',
    ],
    technologies: ['Python', 'File Management', 'OS', 'shutil', 'Automation'],
    github: 'https://github.com/rolan-r-n-r/Sortify',
    download: 'https://github.com/rolan-r-n-r/Sortify/releases/download/v1.0/Sortify_Setup.exe',
    articleUrl: 'https://dev.to/rolan_r_n_r/the-bugs-that-almost-broke-sortify-and-how-i-crushed-them-h3h',
    articleTitle: 'The Bugs That Almost Broke Sortify (And How I Crushed Them)',
    featured: true,
    image: sortify.src,
    imageWidth: 960,
    imageHeight: 960,
    imageSrcSet: sortify.srcSet,
  },
  {
    id: 11,
    slug: 'netplus',
    title: 'NetPlus',
    category: 'Desktop Application',
    seoTitle: 'NetPlus — Rust & Tauri Network Observability | Rolan Lobo',
    seoDescription: 'Local-first packet analysis and flow reconstruction desktop platform built with a multi-crate Rust engine, Tauri v2, React, and SQLite for PCAP inspection.',
    description: 'Local-first network observability platform built with Rust, React, and Tauri for packet decoding, flow reconstruction, protocol exploration, and security analysis with PCAP/PCAPNG processing at its core.',
    longDescription: 'NetPlus (NetPulse) is a beginner-friendly, production-grade Internet observability platform built in Rust and React/Tauri. Reconstructs and visualizes network events on your computer locally and privately.\n\nInstead of presenting raw packet bytes first, NetPlus delivers structured network flow narratives and calibrated confidence scoring, keeping deep technical inspection one click away.\n\nArchitected as a multi-crate Rust workspace (netpulse-engine, netpulse-decode, netpulse-flow, netpulse-storage) paired with a React/Tauri desktop interface.',
    caseStudy: {
      problem: 'Traditional packet analyzers present overwhelming raw hex streams without context, while commercial monitoring tools stream user telemetry to third-party cloud servers.',
      solution: 'Built a local-first network observability platform with Rust, React, and Tauri for packet decoding, flow reconstruction, protocol exploration, and security analysis, with PCAP/PCAPNG processing and offline-first analysis at its core.',
      impact: 'Established a multi-crate Rust workspace spanning packet capture, decoding, flow reconstruction, storage, intelligence, API contracts, and a React/Tauri desktop interface, with strong local-first privacy boundaries and deterministic test/replay infrastructure.',
      learnings: 'Designing process-isolated multi-crate Rust architectures with Tauri v2 IPC required enforcing strict API boundaries. Balancing real-time packet processing throughput against UI re-render frequency highlighted the importance of batched state updates and IPC backpressure.',
    },
    meta: {
      role: 'Creator & Systems Engineer',
      platform: 'Desktop (Rust + Tauri)',
      delivery: 'Local Desktop Application · Multi-Crate Rust · Apache-2.0',
    },
    overview: {
      whatItDoes: 'Reconstructs and visualizes network traffic, protocols, and security events locally as readable flow narratives.',
      primaryFunctionality: 'Packet capture and decoding, PCAP/PCAPNG processing, flow reconstruction, calibrated confidence scoring, and deep inspection.',
      targetUsers: 'Engineers and newcomers seeking a privacy-first, human-friendly alternative to Wireshark without cloud telemetry.',
      differentiator: 'Multi-crate Rust core (engine, decode, flow, storage) paired with a Tauri v2 + React UI and deterministic replay testing.',
    },
    highlights: [
      {
        title: 'Multi-Crate Rust Workspace',
        description: 'Modular architecture across netpulse-engine, netpulse-decode, netpulse-flow, and netpulse-storage.',
        icon: 'layers',
      },
      {
        title: 'Flow Narratives & PCAPNG',
        description: 'Surfaces structured flow narratives and calibrated confidence scoring while keeping raw packet inspection one click away.',
        icon: 'search',
      },
      {
        title: 'Local-First Privacy Boundaries',
        description: 'Runs packet capture, SQLite storage, and security analysis strictly on-device with zero third-party telemetry.',
        icon: 'shield',
      },
      {
        title: 'Tauri v2 IPC & Deterministic Replay',
        description: 'Enforces clean API contracts between Rust and React alongside deterministic test and replay tooling.',
        icon: 'terminal',
      },
    ],
    outcomes: [
      { value: 'Multi-Crate', label: 'Modular Rust engine' },
      { value: 'PCAP / PCAPNG', label: 'Local flow analysis' },
      { value: 'Zero Telemetry', label: '100% local-first' },
    ],
    learningsList: [
      'Process-isolated multi-crate Rust with Tauri v2 IPC requires strict API boundary contracts.',
      'Real-time packet throughput demands batched UI state updates and IPC backpressure to prevent render bottlenecks.',
    ],
    technologies: ['Rust', 'Tauri', 'React', 'TypeScript', 'SQLite', 'PCAP'],
    github: 'https://github.com/rolan-r-n-r/NetPlus',
    articleUrl: 'https://dev.to/rolan_r_n_r/i-built-a-privacy-first-human-friendly-alternative-to-wireshark-in-rust-tauri-4p6i',
    articleTitle: 'I Built a Privacy-First, Human-Friendly Alternative to Wireshark in Rust & Tauri',
    featured: true,
    image: netPlus.src,
    imageWidth: 960,
    imageHeight: 960,
    imageSrcSet: netPlus.srcSet,
  },
  {
    id: 12,
    slug: 'yt-downloader-desktop',
    title: 'YT Downloader — Desktop',
    category: 'Desktop Application',
    seoTitle: 'YT Downloader — Rust & Tauri Desktop App | Rolan Lobo',
    seoDescription: 'Native Windows media downloader built with Rust, Tauri v2, and React supporting up to 8K video, yt-dlp, FFmpeg conversion, playlists, and SponsorBlock.',
    description: 'Native desktop media downloader built with Rust, Tauri, and React. Supports up to 8K video, multiple audio formats, playlists, subtitles, SponsorBlock, and concurrent downloads.',
    longDescription: 'YT Downloader is a native desktop application for grabbing video and audio from YouTube, Vimeo, SoundCloud, and other supported platforms. Built with Rust and Tauri v2 on the backend and React on the frontend — serving as the native desktop counterpart to the YT-Downloader web app.\n\nFeatures include up to 8K resolution video, codec selection (H.264, VP9, AV1), lossy/lossless audio extraction (MP3, FLAC, WAV, Opus), playlist batch processing, thumbnail metadata embedding, custom SponsorBlock segment filtering, and cookie borrowing for gated content.\n\nShips as a standalone Windows installer (.exe) with automatic local setup of yt-dlp and FFmpeg binaries.',
    caseStudy: {
      problem: 'Web-based media downloaders are plagued with intrusive advertisements, rate limits, quality degradation, and privacy risks from tracking user media URLs.',
      solution: 'Built a native desktop application using Rust and Tauri v2 that manages yt-dlp and FFmpeg child processes to download up to 8K video and audio directly to local disk with per-job quality, codec, thumbnail embedding, and SponsorBlock options.',
      impact: 'Released a packaged Windows installer featuring automated prerequisite setup, multi-format conversion, concurrent download queueing, and SponsorBlock integration.',
      learnings: 'Managing asynchronous child process execution for yt-dlp and FFmpeg in Rust required implementing strict process lifecycle cleanup. Implementing async IPC progress events prevented UI locking during long FFmpeg file-stitching operations.',
    },
    meta: {
      role: 'Creator & Systems Engineer',
      platform: 'Windows Desktop (Rust + Tauri)',
      delivery: 'Local Desktop Application · Windows Installer (.exe)',
    },
    overview: {
      whatItDoes: 'Downloads up to 8K video, playlists, subtitles, and lossless audio natively on Windows without ads or URL tracking.',
      primaryFunctionality: 'H.264/VP9/AV1 video, MP3/FLAC/WAV/Opus extraction, playlist batching, thumbnail embedding, cookie borrowing, and SponsorBlock.',
      targetUsers: 'Desktop users seeking fast, ad-free, high-resolution local media archiving across YouTube, Vimeo, and SoundCloud.',
      differentiator: 'Native Rust + Tauri v2 orchestrator with concurrent queueing, SponsorBlock filtering, and automated yt-dlp/FFmpeg setup.',
    },
    highlights: [
      {
        title: '8K Video & Lossless Audio',
        description: 'Supports H.264, VP9, and AV1 video up to 8K plus MP3, FLAC, WAV, and Opus audio extraction.',
        icon: 'zap',
      },
      {
        title: 'Concurrent Queue & Playlists',
        description: 'Runs concurrent downloads with per-job quality, codec, subtitle, and thumbnail metadata embedding.',
        icon: 'layers',
      },
      {
        title: 'Async Rust Process Control',
        description: 'Orchestrates yt-dlp and FFmpeg child processes with clean lifecycle teardown and non-blocking IPC progress.',
        icon: 'terminal',
      },
      {
        title: 'SponsorBlock & Auto-Setup',
        description: 'Filters SponsorBlock segments, supports cookie borrowing, and auto-provisions dependencies in a standalone .exe.',
        icon: 'check',
      },
    ],
    outcomes: [
      { value: 'Up to 8K', label: 'H.264 / VP9 / AV1' },
      { value: '4 Audio Formats', label: 'MP3 / FLAC / WAV / Opus' },
      { value: 'Standalone .exe', label: 'Auto yt-dlp & FFmpeg' },
    ],
    learningsList: [
      'Managing async yt-dlp and FFmpeg child processes in Rust requires strict lifecycle cleanup to prevent orphaned tasks.',
      'Streaming async IPC progress events eliminated UI freezing during intensive FFmpeg file-stitching runs.',
    ],
    technologies: ['Rust', 'Tauri', 'React', 'TypeScript', 'yt-dlp', 'FFmpeg'],
    github: 'https://github.com/rolan-r-n-r/YT_Download',
    download: 'https://github.com/rolan-r-n-r/YT_Download/releases/',
    articleUrl: 'https://dev.to/rolan_r_n_r/building-a-native-desktop-video-downloader-with-rust-and-tauri-what-i-learned-the-hard-way-5b07',
    articleTitle: 'Building a Native Desktop Video Downloader with Rust and Tauri — What I Learned the Hard Way',
    featured: true,
    image: ytDownloaderDesktop.src,
    imageWidth: 960,
    imageHeight: 960,
    imageSrcSet: ytDownloaderDesktop.srcSet,
  },
  {
    id: 5,
    slug: 'yt-downloader',
    title: 'YT-Downloader',
    category: 'Web Application',
    seoTitle: 'YT-Downloader Web — Streaming Media API | Rolan Lobo',
    seoDescription: 'Full-stack React and Express media streamer wrapping yt-dlp for direct video and MP3 downloads without storing files on the server.',
    description: 'Full-stack tool for streaming binary media data through an Express API. Wraps yt-dlp to handle format conversion and quality selection, with zero server-side storage and direct browser streaming.',
    longDescription: 'A full-stack web application exploring binary data streaming through a REST API, serving as the cloud-hosted web counterpart to YT Downloader — Desktop. The Node.js/Express backend wraps yt-dlp to handle media extraction, format conversion (1080p, 720p, 480p video and MP3 audio), and streams output directly to the browser without storing anything server-side.\n\nBuilt with React and Material-UI on the frontend, with a health-check ping on page load to handle Render cold-start latency. An exercise in understanding how binary stream piping, download headers, and concurrent request management work in a Node.js context.',
    caseStudy: {
      problem: 'Wanted to understand how binary data streaming works in a full-stack context — specifically how a backend can pipe a media stream directly to a browser download without buffering the full file in memory.',
      solution: 'Wrapped yt-dlp in a Node.js/Express API that pipes the output stream directly to the HTTP response. Users select format and quality on the React frontend; the backend handles extraction and format conversion in a single pass.',
      impact: 'Handles 1080p, 720p, 480p video and MP3 audio extraction. Zero data stored server-side. Download times average under 10 seconds for standard-length videos. Hosted on Render.',
      learnings: 'Render free tier cold-start delays required a health-check ping on page load. Concurrent download requests can saturate a single-process Node server — would implement a Bull/Redis job queue for production-scale concurrency.',
    },
    meta: {
      role: 'Creator & Full-Stack Engineer',
      platform: 'Web Application',
      delivery: 'Cloud-Hosted Web App · Live on Render · MIT',
    },
    overview: {
      whatItDoes: 'Streams video and MP3 audio downloads through an Express API without storing files on the server.',
      primaryFunctionality: 'Format conversion and quality selection (1080p, 720p, 480p, MP3) powered by yt-dlp and direct HTTP stream piping.',
      targetUsers: 'Users seeking direct browser media downloads and developers exploring binary Node.js stream piping.',
      differentiator: 'Single-pass binary stream piping to the HTTP response with zero server-side storage or memory buffering.',
    },
    highlights: [
      {
        title: 'Direct Binary Stream Piping',
        description: 'Pipes yt-dlp output straight through the Node.js/Express HTTP response without buffering files on disk.',
        icon: 'terminal',
      },
      {
        title: 'Multi-Quality Media Conversion',
        description: 'Supports 1080p, 720p, and 480p video alongside MP3 audio extraction in a single pass.',
        icon: 'file',
      },
      {
        title: 'Cold-Start Health Check',
        description: 'React and Material-UI frontend runs an automatic health-check ping on load for Render hosting.',
        icon: 'zap',
      },
      {
        title: 'Zero Server-Side Storage',
        description: 'No user downloads or media files are persisted on the backend at any stage.',
        icon: 'shield',
      },
    ],
    outcomes: [
      { value: '1080p / MP3', label: 'Video & audio formats' },
      { value: '< 10s', label: 'Avg standard download' },
      { value: '0 bytes', label: 'Stored server-side' },
    ],
    learningsList: [
      'Render free-tier cold-start delays required an initial health-check ping on page load.',
      'Concurrent downloads can saturate a single-process Node server; a Bull/Redis job queue would scale concurrency cleanly.',
    ],
    technologies: ['React', 'Node.js', 'Express', 'yt-dlp', 'Material-UI'],
    github: 'https://github.com/rolan-r-n-r/YT-Downloader',
    liveDemo: 'https://yt-rnr.onrender.com/',
    articleUrl: 'https://dev.to/rolan_r_n_r/how-i-figured-out-how-youtube-downloaders-actually-work-12j3',
    articleTitle: 'How I Figured Out How YouTube Downloaders Actually Work',
    featured: false,
    image: ytDownloader.src,
    imageWidth: 960,
    imageHeight: 960,
    imageSrcSet: ytDownloader.srcSet,
  },
  {
    id: 8,
    slug: 'contact-manager',
    title: 'Contact-Manager',
    category: 'Android App',
    seoTitle: 'Contact-Manager — Android & Web Contact App | Rolan Lobo',
    seoDescription: 'Cross-platform Android APK and PWA built with React, TypeScript, and Tailwind CSS for organizing contacts with notes, file attachments, tags, and JSON backups.',
    description: 'Free contact management app for Android. Organize contacts with notes, files, and links. Clean, responsive contact manager with search, edit, and backup features. APK available for download.',
    longDescription: 'Contact Manager is a modern, feature-rich contact management application for Android and web. This free app helps you organize personal and professional contacts with advanced features beyond basic phone contacts. Store detailed contact information, attach files and documents, add notes and reminders, save useful links, and efficiently search through your contacts. Built with TypeScript and Tailwind CSS for a clean, responsive, and fast user interface. Features include: add/edit/delete contacts, advanced search and filtering, attach multiple files per contact, rich text notes, categorization with tags, favorites system, dark mode support, local storage with export/import, and cross-platform support (Android APK + Web). Perfect for professionals, entrepreneurs, and anyone needing robust contact organization. Download the free Android APK or use the web version online.',
    caseStudy: {
      problem: "Native Android contact apps are locked to the phone's ecosystem and lack features like file attachments, rich notes, or offline web access. Users wanted a cross-platform alternative they actually own.",
      solution: 'Built a Progressive Web App with a React + TypeScript frontend and Tailwind CSS, published simultaneously as an Android APK via Capacitor. Local storage with JSON export/import ensures users control their data entirely.',
      impact: 'Available as a live web PWA (contact-manager-rnr.vercel.app) and an installable Android APK packaged via Capacitor under the MIT licence. Combines advanced search, tag filtering, multi-file attachments, dark mode, and JSON backup portability.',
      learnings: 'PWA caching strategies are nuanced — a bad service worker can serve stale data indefinitely. Learned to implement a network-first cache strategy for dynamic content. Would add end-to-end encrypted cloud sync as an opt-in feature in v2.',
    },
    meta: {
      role: 'Creator & Engineer',
      platform: 'Android APK & Web PWA',
      delivery: 'Hybrid Web & Mobile Application · PWA & APK · MIT',
    },
    overview: {
      whatItDoes: 'Organizes personal and professional contacts with attached files, rich text notes, links, and tags.',
      primaryFunctionality: 'Contact CRUD, advanced search and tag filtering, multi-file attachments, favorites, dark mode, and JSON export/import.',
      targetUsers: 'Professionals, entrepreneurs, and Android or web users wanting portable, user-owned contact records.',
      differentiator: 'Ships simultaneously as a browser PWA and Capacitor Android APK with local-first storage and full JSON portability.',
    },
    highlights: [
      {
        title: 'Rich Contact Context',
        description: 'Attaches multiple files and documents, saves useful links, and stores rich text notes per contact.',
        icon: 'file',
      },
      {
        title: 'Search, Tags & Favorites',
        description: 'Fast filtering by categories, custom tags, and favorites in a clean dark-mode Tailwind CSS UI.',
        icon: 'search',
      },
      {
        title: 'Android APK + Web PWA',
        description: 'Built once in React and TypeScript and delivered both online and as a Capacitor Android package.',
        icon: 'smartphone',
      },
      {
        title: 'Portable JSON Backups',
        description: 'Stores records locally with full JSON export and import so users never lose ownership of data.',
        icon: 'shield',
      },
    ],
    outcomes: [
      { value: 'PWA + APK', label: 'Web & Android delivery' },
      { value: 'JSON', label: 'Full export & import' },
      { value: 'Local-First', label: 'User-controlled storage' },
    ],
    learningsList: [
      'Service worker caching requires care so stale data is not served indefinitely — switched to a network-first strategy for dynamic content.',
      'Opt-in end-to-end encrypted cloud sync is planned for a future v2 release.',
    ],
    technologies: ['TypeScript', 'React', 'Tailwind CSS', 'Progressive Web App', 'Android'],
    github: 'https://github.com/rolan-r-n-r/Contact-manager',
    liveDemo: 'https://contact-manager-rnr.vercel.app/',
    download: 'https://github.com/rolan-r-n-r/Contact-manager/releases/download/v1.0/Contact-Manager.apk',
    featured: false,
    image: contactManager.src,
    imageWidth: 960,
    imageHeight: 960,
    imageSrcSet: contactManager.srcSet,
  },
  {
    id: 7,
    slug: 'rnr-portfolio',
    title: 'RNR Portfolio',
    category: 'Web Application',
    seoTitle: 'RNR Portfolio — Prerendered React Architecture | Rolan Lobo',
    seoDescription: "Case study of Rolan Lobo's custom React 19, TypeScript, and Vite portfolio featuring Puppeteer static prerendering, WCAG AA contrast, and strict CSP.",
    description: 'This portfolio. Custom-built React + TypeScript application with Framer Motion, Puppeteer static prerendering, code-split lazy loading, and accessibility-first architecture.',
    longDescription: 'This site. Built from scratch with React, TypeScript, Vite, and Framer Motion. Design decisions were driven by performance constraints: lazy-loaded routes, AVIF image optimisation, Puppeteer static pre-rendering, prefers-reduced-motion support, and semantic HTML throughout.\n\nHosted on Netlify with CI/CD and automated SEO/accessibility verification on every commit. Styled with styled-components — a choice I would revisit in favour of CSS Modules to reduce runtime overhead.',
    caseStudy: {
      problem: "Generic portfolio templates look identical and fail to communicate a developer's actual personality or technical depth. Recruiters spend under 10 seconds on a portfolio before deciding.",
      solution: 'Designed and built a custom React + TypeScript portfolio from scratch with Framer Motion page transitions, Puppeteer static prerendering, an accessibility-first component hierarchy, structured data, and performance budgets enforced via Vite build analysis.',
      impact: 'Ships static pre-rendered HTML for every route with strict CSP headers, WCAG AA contrast, automated build verification, and Netlify CI/CD on every commit.',
      learnings: 'Animation and accessibility are often in tension — prefers-reduced-motion support is non-negotiable. Also discovered that styled-components adds non-trivial runtime overhead; would evaluate CSS Modules next time.',
    },
    meta: {
      role: 'Designer & Engineer',
      platform: 'Web Application',
      delivery: 'Cloud-Hosted Web App · Prerendered on Netlify · MIT',
    },
    overview: {
      whatItDoes: 'Presents shipped software case studies, technical writing, and engineering profile in a custom React + TypeScript site.',
      primaryFunctionality: 'Code-split lazy routes, Puppeteer static prerendering, AVIF image pipelines, structured JSON-LD, and accessibility primitives.',
      targetUsers: 'Recruiters, hiring managers, and prospective engineering clients reviewing shipped work.',
      differentiator: 'Zero-template custom build combining per-route static prerendering, strict CSP headers, WCAG AA contrast, and automated verification.',
    },
    highlights: [
      {
        title: 'Puppeteer Static Prerendering',
        description: 'Renders every route into static HTML with inlined styles and verified head metadata at build time.',
        icon: 'zap',
      },
      {
        title: 'Accessibility-First UI',
        description: 'Enforces WCAG AA contrast, semantic landmarks, focus trapping, and prefers-reduced-motion support.',
        icon: 'check',
      },
      {
        title: 'Performance Budgets & AVIF',
        description: 'Pairs lazy-loaded route chunks with responsive AVIF srcSet assets and Vite bundle analysis.',
        icon: 'layers',
      },
      {
        title: 'Strict CSP & CI Verification',
        description: 'Validates canonical tags, headings, and sitemap integrity automatically on every Netlify deploy.',
        icon: 'shield',
      },
    ],
    outcomes: [
      { value: '100% Routes', label: 'Statically prerendered' },
      { value: 'WCAG AA', label: 'Contrast verified' },
      { value: 'Strict CSP', label: 'Automated CI checks' },
    ],
    learningsList: [
      'Motion and accessibility sit in natural tension — honoring prefers-reduced-motion is non-negotiable.',
      'Runtime CSS-in-JS (styled-components) carries measurable runtime overhead; CSS Modules would be evaluated next time.',
    ],
    technologies: ['React', 'TypeScript', 'Styled-Components', 'Framer Motion', 'Vite', 'Netlify'],
    github: 'https://github.com/rolan-r-n-r/RNR',
    featured: false,
  },
  {
    id: 9,
    slug: 'linknest',
    title: 'LinkNest',
    category: 'Android App',
    seoTitle: 'LinkNest — Offline-First Mobile Bookmark App | Rolan Lobo',
    seoDescription: 'Private Flutter bookmark and document manager for Android and iOS using local SQLite full-text search with zero internet permission required.',
    description: 'Offline-first Android and iOS app for organising links, documents, and notes. Local SQLite database, full-text search, category and tag system. Zero internet permission. A genuinely private alternative to Pocket and Raindrop.io.',
    longDescription: 'LinkNest is an offline-first mobile app for organising links, documents, and notes — built as a private alternative to cloud-based tools like Pocket and Raindrop.io.\n\nAll data is stored in a local SQLite database. Full-text search, category and tag organisation, and document attachment support are built in. Zero internet permission is declared in the manifest — privacy is verifiable, not a marketing claim.\n\nReleased as LinkNest v2.0 APK. Supports Android and iOS via Flutter.',
    caseStudy: {
      problem: 'Cloud-based bookmarking tools (Pocket, Raindrop.io) require accounts, phone home constantly, and delete your data when you stop paying. Users wanted a genuinely private, offline-first alternative they fully control.',
      solution: 'Built a Flutter mobile app with a local SQLite database, full-text search, category/tag organisation, and document attachment support. All data lives exclusively on the device — no network permission required.',
      impact: 'Released as LinkNest v2.0 APK. Supports Android and iOS. Handles thousands of links and documents with instant full-text search. Zero internet permission declared — verifiable privacy by design.',
      learnings: 'Flutter cross-platform support is mostly true, but platform-specific file picker behaviour required separate Android and iOS implementations. Would prioritise a unified abstraction layer earlier to avoid late-stage rewrites.',
    },
    meta: {
      role: 'Creator & Mobile Engineer',
      platform: 'Android & iOS (Flutter)',
      delivery: 'Offline Mobile Application · v2.0 Android APK',
    },
    overview: {
      whatItDoes: 'Organizes bookmarks, documents, and notes completely offline on mobile as a private alternative to Pocket and Raindrop.io.',
      primaryFunctionality: 'Local SQLite storage, instant full-text search, category and tag taxonomy, and document attachments.',
      targetUsers: 'Android and iOS users wanting an account-free, genuinely private mobile knowledge base.',
      differentiator: 'Declares zero internet permission in the app manifest — privacy is structurally verifiable by design.',
    },
    highlights: [
      {
        title: 'Zero Internet Permission',
        description: 'Manifest declares no network access at all, guaranteeing saved links and notes never leave the device.',
        icon: 'shield',
      },
      {
        title: 'Local SQLite Full-Text Search',
        description: 'Queries thousands of saved bookmarks, notes, and attached documents instantaneously offline.',
        icon: 'search',
      },
      {
        title: 'Categories, Tags & Files',
        description: 'Pairs structured bookmark tagging with local document attachment support.',
        icon: 'layers',
      },
      {
        title: 'Cross-Platform Flutter',
        description: 'Engineered in Dart and Flutter for both Android and iOS, shipped as LinkNest v2.0 APK.',
        icon: 'smartphone',
      },
    ],
    outcomes: [
      { value: 'v2.0 APK', label: 'Shipped release' },
      { value: '0 Network', label: 'Permissions declared' },
      { value: 'SQLite FTS', label: 'Instant local search' },
    ],
    learningsList: [
      'Platform-specific file picker behavior required separate Android and iOS handling despite Flutter cross-platform code.',
      'Designing a unified platform abstraction layer early avoids late-stage rewrites.',
    ],
    technologies: ['Flutter', 'Dart', 'SQLite', 'Android', 'iOS'],
    github: 'https://github.com/rolan-r-n-r/LinkNest',
    download: 'https://github.com/rolan-r-n-r/LinkNest/releases/download/v2.0/LinkNest-v2.0.apk',
    articleUrl: 'https://dev.to/rolan_r_n_r/i-built-linknest-because-my-brain-is-full-and-my-bookmarks-are-a-disaster-1fl2',
    articleTitle: 'I Built LinkNest Because My Brain Is Full and My Bookmarks Are a Disaster',
    featured: false,
    image: linkNest.src,
    imageWidth: 960,
    imageHeight: 960,
    imageSrcSet: linkNest.srcSet,
  },
];

export const PROJECT_CATEGORIES = ['All', 'Desktop Application', 'Web Application', 'Android App'] as const;

export const projectPath = (slug: string): string => `/projects/${slug}/`;

export function getProjectBySlug(slug: string | undefined): Project | null {
  if (!slug) return null;
  return projectsData.find(project => project.slug === slug) ?? null;
}
export type ProjectCategory = typeof PROJECT_CATEGORIES[number];
