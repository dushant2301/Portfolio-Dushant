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
