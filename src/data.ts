import { Project, SkillCategory, DesignItem, CertificateItem } from './types';

export const projectsData: Project[] = [
  {
    id: 'telecam',
    title: 'TeleCam',
    description: 'A consent-first Python Windows webcam automation app that captures images at configurable intervals during an authorized session and delivers them to Telegram. Features system tray integration, a smart network monitor, and secure environment-based credentials.',
    image: '',
    tags: ['Python', 'OpenCV', 'Telegram Bot API', 'Tkinter'],
    codeUrl: 'https://github.com/dushant2301/TeleCam',
    liveUrl: '',
  },
  {
    id: 'aarogya-lekha',
    title: 'Aarogya Lekha',
    description: 'A digital health record system that securely stores and manages patient data. It uses QR codes for instant cross-hospital access to patient details, featuring a web dashboard and secure cloud storage.',
    image: '',
    tags: ['JavaScript', 'HTML', 'CSS', 'Firebase'],
    codeUrl: 'https://github.com/dushant2301/Aarogya_Lekha',
    liveUrl: '',
  },
  {
    id: 'chess-master',
    title: 'ChessMaster',
    description: 'A fully functional chess web application built using HTML, CSS, and JavaScript that allows players to enjoy a complete chess experience directly in their browser.',
    image: '',
    tags: ['JavaScript', 'HTML', 'CSS'],
    codeUrl: 'https://github.com/dushant2301/ChessMaster',
    liveUrl: '',
  },
  {
    id: 'traffic-intersection-simulator',
    title: 'Traffic Intersection Simulator',
    description: 'An interactive junction simulator built to visualize process synchronization and resource allocation. It models vehicle flow at a 4-way intersection to demonstrate circular wait, circular deadlock simulation, deadlock recovery, and starvation prevention using round-robin signal scheduling.',
    image: '',
    tags: ['Python', 'Pygame', 'Tkinter'],
    codeUrl: 'https://github.com/dushant2301/Traffic-Intersection-Simulator',
    liveUrl: '',
  },
];

export const skillsData: SkillCategory[] = [
  {
    title: 'Frontend',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'],
  },
  {
    title: 'Backend & DB',
    skills: ['Firebase', 'Firestore', 'Firebase Authentication'],
  },
  {
    title: 'Programming',
    skills: ['Java', 'Python', 'C', 'C++'],
  },
  {
    title: 'Tools',
    skills: ['Git', 'GitHub', 'VS Code', 'Figma'],
  },
  {
    title: 'Design',
    skills: ['UI Design', 'Wireframing', 'Responsive Design'],
  },
];

export const designsData: DesignItem[] = [
  // Posters
  {
    id: 'p1',
    category: 'posters',
    title: 'Tech Fest 2025 Keynote Poster',
    image: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'p2',
    category: 'posters',
    title: 'Cyber Security Awareness Banner',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'p3',
    category: 'posters',
    title: 'Clean Energy Abstract Poster',
    image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=600&auto=format&fit=crop',
  },
  // UI Designs
  {
    id: 'ui1',
    category: 'ui',
    title: 'E-Learning Spatial Dashboard',
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'ui2',
    category: 'ui',
    title: 'Smart Wallet Mobile App Spec',
    image: 'https://images.unsplash.com/photo-1616469829581-73993eb86b02?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'ui3',
    category: 'ui',
    title: 'Smart Home IoT Panel',
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=600&auto=format&fit=crop',
  },
  // Social Media
  {
    id: 'soc1',
    category: 'social',
    title: 'IEEE Speaker Announcement Card',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'soc2',
    category: 'social',
    title: 'Weekly UI Design Challenge Post',
    image: 'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?q=80&w=600&auto=format&fit=crop',
  },
  // Branding
  {
    id: 'brand1',
    category: 'branding',
    title: 'Dushant Developer Logo System',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: 'brand2',
    category: 'branding',
    title: 'Nagpur CSE Student Council Badge',
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=600&auto=format&fit=crop',
  },
];

export const certificatesData: CertificateItem[] = [
  {
    id: 'cert-1',
    title: 'Google Cloud Certified: Cloud Digital Leader',
    issuer: 'Google Cloud',
    date: 'April 2025',
    credentialId: 'GCC-CDL-984210',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=600&auto=format&fit=crop',
    skillsVerified: ['Google Cloud Platform', 'Cloud Architecture', 'Infrastructure scaling'],
  },
  {
    id: 'cert-2',
    title: 'React Software Engineering Core',
    issuer: 'HackerRank verified',
    date: 'November 2024',
    credentialId: 'HR-RSEC-32948',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=600&auto=format&fit=crop',
    skillsVerified: ['React lifecycle', 'State Management', 'ES6+', 'Performance Optimizations'],
  },
  {
    id: 'cert-3',
    title: 'Firebase Developer Path Certification',
    issuer: 'Google Developers',
    date: 'January 2025',
    credentialId: 'GDEV-FB-54602',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop',
    skillsVerified: ['Firestore Security Rules', 'Firebase Authentication', 'Cloud Functions'],
  },
  {
    id: 'cert-4',
    title: 'UI/UX Design Certification',
    issuer: 'Figma Academy',
    date: 'June 2024',
    credentialId: 'FA-UIUX-22340',
    image: 'https://images.unsplash.com/photo-1541462608141-2758572426af?q=80&w=600&auto=format&fit=crop',
    skillsVerified: ['Wireframing', 'Responsive UI Design', 'Typography', 'Visual Hierarchy'],
  },
];
