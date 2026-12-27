import { BlogCategory, BlogPost } from '../types';

export const SITE_URL = 'https://portfolio-dushant.vercel.app';

export const BLOG_CATEGORIES: BlogCategory[] = [
  'All',
  'Full-Stack',
  'HealthTech',
  'Cybersecurity',
  'UI & Motion',
];

export const blogsData: BlogPost[] = [
  {
    slug: 'minimal-id-password-auth-sqlite-findmypart',
    title: 'Replacing Heavy Auth with Minimal ID & Password Login Flows (FindMyPart Case Study)',
    metaTitle: 'Minimal ID & Password Auth with SQLite | FindMyPart Case Study',
    metaDescription:
      'How I built a fast, minimal authentication flow with SQLite for the FindMyPart hackathon web app without heavy third-party lock-in.',
    keywords: [
      'SQLite authentication',
      'hackathon web app',
      'FindMyPart',
      'full-stack developer portfolio',
      'minimal web UI',
    ],
    category: 'Full-Stack',
    readTime: '5 min read',
    publishedDate: '2026-03-18',
    excerpt:
      'Why pivoting from heavy phone/OTP auth to a minimal ID-and-password portal backed by SQLite let me ship FindMyPart faster and deploy reliably during a 24-hour hackathon.',
    content: [
      {
        heading: 'The Hackathon Bottleneck: Heavy Auth Flows',
        paragraphs: [
          'During a 24-hour hackathon, complex third-party authentication flows often slow down prototyping and introduce fragile points of failure. Phone OTP quotas, callback URL mismatches, and SDK boilerplate eat up hours that should go into solving the core user problem.',
          'For FindMyPart (The Missing Spare Part), judges and users needed to log in quickly, search spare-part availability, and place requests without waiting on SMS gateways or multi-step onboarding screens.',
        ],
      },
      {
        heading: 'Pivoting to a Minimal ID & Password Portal',
        paragraphs: [
          'I replaced the heavy phone/OTP pipeline with a clean, minimal ID-and-password portal backed directly by SQLite. Keeping credentials, inventory records, and session lookups inside a single lightweight database eliminated external service dependencies and made end-to-end testing deterministic.',
        ],
        bullets: [
          'Single-file SQLite database for zero-latency local reads and simple schema migrations.',
          'Hashed passwords with salted verification so simplicity never meant storing plaintext secrets.',
          'Clear validation states and compact form controls designed for mobile and desktop viewports.',
          'Zero third-party vendor lock-in, keeping deployment straightforward across Vercel and Render.',
        ],
        code: {
          label: 'Minimal schema pattern (SQLite)',
          snippet: `CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT DEFAULT 'buyer',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);`,
        },
      },
      {
        heading: 'Shipping Fast Without Clutter',
        paragraphs: [
          'Pairing a restrained database layer with a classic, responsive interface let the team iterate on spare-part discovery, request tracking, and status updates right up to the final demo. When an evaluator opened the live URL, login took under two seconds—no broken OTP redirects, no stalled loaders.',
        ],
        callout:
          'Rule of thumb for hackathons: pick the simplest auth mechanism that preserves basic security hygiene and removes external failure modes during live judging.',
      },
    ],
    relatedProjects: [
      {
        name: 'FindMyPart',
        href: '#projects',
        description: 'Spare-part lookup hackathon web app with minimal SQLite authentication.',
      },
      {
        name: 'Paisa Tracker',
        href: 'https://github.com/dushant2301/Paisa_Tracker',
        description: 'Lightweight student expense tracker deployed cleanly on Vercel.',
        external: true,
      },
    ],
  },
  {
    slug: 'offline-first-healthcare-triage-mediclin-rural',
    title: 'Building Offline-Resilient Healthcare Triage Systems with QR Patient IDs',
    metaTitle: 'Offline-First Healthcare Triage with QR Patient IDs | MediClin Rural',
    metaDescription:
      'Designing MediClin Rural: unique QR patient IDs, Supabase integration, and low-connectivity fallback for rural healthcare referrals.',
    keywords: [
      'offline-first web app',
      'QR patient ID',
      'MediClin Rural',
      'Supabase healthcare app',
      'rural triage system',
    ],
    category: 'HealthTech',
    readTime: '6 min read',
    publishedDate: '2026-04-02',
    excerpt:
      'How MediClin Rural separates patient registration from doctor QR scanning, generates unique MC-2026-XXXXXX QR codes, and stays resilient on low-connectivity clinics.',
    content: [
      {
        heading: 'Designing for Low-Connectivity Reality',
        paragraphs: [
          'Rural primary health centers cannot rely on uninterrupted high-speed internet. A triage web app that blocks every screen on a cloud round-trip fails the exact clinicians who need it most.',
          'While building MediClin Rural, I structured the application around fast local feedback, clear role separation, and resilient cloud synchronization with Supabase so intake staff can keep working even when bandwidth drops.',
        ],
      },
      {
        heading: 'Separate Registration & Doctor QR Scanning Workflows',
        paragraphs: [
          'Combining registration forms and doctor triage inside one screen creates clutter and increases accidental edits. Splitting the workflow into two focused views—intake registration and QR scan lookup—cut taps per patient and avoided duplicate registrations.',
        ],
        bullets: [
          'Unique deterministic patient IDs in the format MC-2026-XXXXXX encoded directly into scannable QR codes.',
          'Direct QR scan redirects that immediately pull up the existing record instead of prompting a new form.',
          'Supabase schema updates planned defensively with nullable fallback fields for smooth backward compatibility.',
          'Local state caching so recently registered cards remain readable during brief network interruptions.',
        ],
        code: {
          label: 'Readable QR Patient ID generator',
          snippet: `export function createPatientId(sequence: number): string {
  const year = new Date().getFullYear();
  const padded = String(sequence).padStart(6, '0');
  return \`MC-\${year}-\${padded}\`; // e.g., MC-2026-000142
}`,
        },
      },
      {
        heading: 'Performance on Low-End Devices',
        paragraphs: [
          'Budget Android phones are the standard hardware in rural outreach camps. Avoiding heavy animation libraries on intake forms, minimizing bundle payloads, and using crisp contrast tokens kept every referral view snappy and legible under bright daylight.',
        ],
        callout:
          'This architecture builds directly on earlier QR record lessons from Arogyalekha, pushing the workflow further toward low-bandwidth resilience.',
      },
    ],
    relatedProjects: [
      {
        name: 'MediClin Rural',
        href: '#projects',
        description: 'Offline-resilient rural triage and QR referral workflow.',
      },
      {
        name: 'Arogyalekha',
        href: 'https://github.com/dushant2301/Aarogya_Lekha',
        description: 'QR-based digital health record system backed by Firebase.',
        external: true,
      },
    ],
  },
  {
    slug: 'apex-ctf-technex-26-cybersecurity-lessons',
    title: "Lessons from APEX CTF (TECHNEX'26): Web Exploitation, Crypto & Digital Forensics",
    metaTitle: "APEX CTF (TECHNEX'26) Write-Up: Web, Crypto & Forensics Lessons",
    metaDescription:
      'Practical takeaways from competing in the APEX CTF online qualifier—covering web security, cryptography, and digital forensics basics.',
    keywords: [
      'APEX CTF',
      'TECHNEX 26',
      'cybersecurity student blog',
      'web exploitation',
      'digital forensics CTF',
    ],
    category: 'Cybersecurity',
    readTime: '5 min read',
    publishedDate: '2026-04-20',
    excerpt:
      'Methodical debugging lessons from competing in the APEX CTF online qualifier hosted by SVPCET Nagpur on CTF7—spanning web exploitation, crypto, and forensics.',
    content: [
      {
        heading: 'Why CTFs Make You a Sharper Developer',
        paragraphs: [
          "Competing in the APEX CTF online qualifier hosted by SVPCET Nagpur on CTF7 sharpened how I inspect both applications and security flaws. Under a ticking clock, guessing rarely works—structured observation does.",
        ],
      },
      {
        heading: 'A Repeatable Three-Domain Checklist',
        paragraphs: [
          'Across web exploitation, cryptography, and digital forensics challenges, breaking the problem into tiny verifiable steps saved far more time than jumping straight to automated scanners.',
        ],
        bullets: [
          'Web Exploitation: Inspect every HTTP request, response header, cookie flag, and client-side JavaScript handler before testing edge-case inputs.',
          'Cryptography: Identify encoding chains first (Base64, Hex, ROT, URL encoding) and verify assumptions about key reuse or weak padding.',
          'Digital Forensics: Check file signatures (magic bytes), embedded metadata, and timeline consistency before concluding what an artifact contains.',
        ],
      },
      {
        heading: 'Bringing Security Habits Back to Production Code',
        paragraphs: [
          'Every CTF task mirrors a real-world mistake developers make when shipping fast: trusting client-side validation alone, exposing secrets in public repositories, or logging sensitive identifiers. Treating my own student projects with the same reviewer mindset immediately improved how I handle environment variables, auth checks, and input sanitization.',
        ],
        callout:
          'Never skip checking what your browser sends over the wire—most beginner web bugs sit in plain sight inside DevTools.',
      },
    ],
    relatedProjects: [
      {
        name: 'FindMyPart',
        href: '#projects',
        description: 'Applying minimal attack surface and clean auth checks to web apps.',
      },
      {
        name: 'TeleCam',
        href: 'https://github.com/dushant2301/TeleCam',
        description: 'Consent-first webcam automation using environment-isolated credentials.',
        external: true,
      },
    ],
  },
  {
    slug: 'editorial-ui-design-gsap-animations-portfolio',
    title: 'Breaking Out of Generic AI-Slop UIs with Editorial Design & GSAP',
    metaTitle: 'Editorial UI Design & Performant GSAP Animations | Portfolio Notes',
    metaDescription:
      'How to replace generic gradient SaaS templates with disciplined typography, clean CSS tokens, and GPU-friendly GSAP animations.',
    keywords: [
      'GSAP portfolio animations',
      'editorial web design',
      'ScrollTrigger performance',
      'React UI design',
      'Tailwind CSS portfolio',
    ],
    category: 'UI & Motion',
    readTime: '4 min read',
    publishedDate: '2026-05-08',
    excerpt:
      'Replacing cookie-cutter gradient templates with disciplined typography, reusable CSS design tokens, and GPU-friendly GSAP ScrollTrigger reveals.',
    content: [
      {
        heading: 'Spotting Template Fatigue',
        paragraphs: [
          'Many modern AI-generated websites look instantly interchangeable: loud purple-to-cyan gradients, heavy glowing borders on every box, and cluttered bento grids fighting for attention. Good engineering UI feels calm, legible, and intentional.',
        ],
      },
      {
        heading: 'Tokens First, Decoration Last',
        paragraphs: [
          'Anchoring the portfolio around restrained CSS custom properties—consistent surface layers, readable contrast ratios, and clear typographic pairing between display headings and clean body prose—makes new sections like this Engineering Blog slot in seamlessly without inventing new visual noise.',
        ],
        bullets: [
          'Keep animation strictly on GPU-composited properties (transform and opacity) to avoid layout thrashing.',
          'Wrap GSAP animations inside gsap.context() so React strict mode and unmounts clean up every ScrollTrigger cleanly.',
          'Always check prefers-reduced-motion before running scroll reveals so motion-sensitive visitors get instant clarity.',
          'Maintain crisp focus-visible outlines and Esc-key handling on interactive readers and modals.',
        ],
        code: {
          label: 'Reduced-motion-safe ScrollTrigger batch',
          snippet: `const mm = gsap.matchMedia();
mm.add('(prefers-reduced-motion: no-preference)', () => {
  ScrollTrigger.batch('.blog-card', {
    start: 'top 88%',
    once: true,
    onEnter: (batch) =>
      gsap.from(batch, {
        y: 18,
        opacity: 0,
        duration: 0.45,
        stagger: 0.08,
        ease: 'power2.out',
      }),
  });
});`,
        },
      },
      {
        heading: 'Purposeful Motion Wins',
        paragraphs: [
          'When every transition helps the reader track where they are—instead of showing off—the page feels fast on both 375px phones and 1440px monitors.',
        ],
      },
    ],
    relatedProjects: [
      {
        name: 'Arogyalekha',
        href: 'https://github.com/dushant2301/Aarogya_Lekha',
        description: 'Clean dashboard layout tailored for rapid hospital QR scanning.',
        external: true,
      },
      {
        name: 'Paisa Tracker',
        href: 'https://github.com/dushant2301/Paisa_Tracker',
        description: 'Focused personal finance UI built without visual clutter.',
        external: true,
      },
    ],
  },
  {
    slug: 'deploying-full-stack-projects-vercel-render',
    title: 'From Local Dev to Production: Deploying Student Projects on Vercel & Render',
    metaTitle: 'Deploying Student Projects on Vercel & Render | SEO Checklist',
    metaDescription:
      'A practical checklist for deploying HTML/React frontends on Vercel and backends on Render, with SEO, robots.txt, and sitemap setup.',
    keywords: [
      'Vercel deployment checklist',
      'Render backend errors',
      'technical SEO sitemap robots.txt',
      'student developer portfolio',
    ],
    category: 'Full-Stack',
    readTime: '6 min read',
    publishedDate: '2026-05-24',
    excerpt:
      'Lessons from deploying Arogyalekha, Paisa Tracker, and FindMyPart: fixing Render status 127 errors, configuring vercel.json rewrites, and shipping clean SEO.',
    content: [
      {
        heading: 'Localhost Is Only Half the Job',
        paragraphs: [
          'Across builds like Arogyalekha, Paisa Tracker, and FindMyPart, the biggest deployment surprises rarely came from application logic. They came from missing start commands on Render (exit status 127), hardcoded localhost API URLs, and broken relative asset paths.',
        ],
      },
      {
        heading: 'The Production Pre-Flight Checklist',
        paragraphs: [
          'Running through five quick checks before pushing to main prevents the majority of silent production bugs and indexing headaches.',
        ],
        bullets: [
          'Verify start commands and dependency lists (requirements.txt with gunicorn/uvicorn on Render, exact build script on Vercel).',
          'Move all API base URLs and keys into environment variables—never commit .env files or hardcode localhost origins.',
          'Add SPA fallback rewrites in vercel.json so direct visits to nested routes like /blog/:slug never return a 404.',
          'Ship a valid public/sitemap.xml and public/robots.txt alongside canonical URLs and JSON-LD structured data.',
          'Inspect responsive layout at 375px, 768px, and 1440px before sharing the live link.',
        ],
        code: {
          label: 'vercel.json SPA rewrite for /blog/:slug',
          snippet: `{
  "rewrites": [
    { "source": "/((?!assets/|sitemap\\\\.xml|robots\\\\.txt|.*\\\\..*).*)", "destination": "/index.html" }
  ]
}`,
        },
      },
      {
        heading: 'Closing the Loop with Technical SEO',
        paragraphs: [
          'Clean semantic HTML, accurate meta descriptions, and internal links between engineering write-ups and live projects help both Google and Bing understand what you build—turning a static portfolio into a discoverable body of engineering work.',
        ],
      },
    ],
    relatedProjects: [
      {
        name: 'FindMyPart',
        href: '#projects',
        description: 'Frontend + lightweight backend deployed across Vercel and Render.',
      },
      {
        name: 'Arogyalekha',
        href: 'https://github.com/dushant2301/Aarogya_Lekha',
        description: 'Cloud-connected health record platform hosted for cross-hospital access.',
        external: true,
      },
      {
        name: 'Paisa Tracker',
        href: 'https://github.com/dushant2301/Paisa_Tracker',
        description: 'Production UPI expense tracker deployed on Vercel.',
        external: true,
      },
    ],
  },
];
