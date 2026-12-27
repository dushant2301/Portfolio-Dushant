export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  codeUrl: string;
  liveUrl: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface DesignItem {
  id: string;
  category: 'posters' | 'ui' | 'social' | 'branding';
  title: string;
  image: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  image: string;
  skillsVerified: string[];
}

export type BlogCategory =
  | 'All'
  | 'Full-Stack'
  | 'HealthTech'
  | 'Cybersecurity'
  | 'UI & Motion';

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  code?: {
    label: string;
    snippet: string;
  };
  callout?: string;
}

export interface RelatedProjectLink {
  name: string;
  href: string;
  description: string;
  external?: boolean;
}

export interface BlogPost {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  category: Exclude<BlogCategory, 'All'>;
  readTime: string;
  publishedDate: string;
  excerpt: string;
  content: BlogSection[];
  relatedProjects: RelatedProjectLink[];
}
