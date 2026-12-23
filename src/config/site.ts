export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  detail?: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: 'mail' | 'github' | 'linkedin';
  external?: boolean;
}

export const SITE = {
  title: 'Yutong Ji',
  handle: 'Jerton',
  description:
    'Personal homepage of Yutong Ji, a Physics Ph.D. student at Peking University working on heavy-ion collisions and building interactive tools.',
  url: 'https://jerton.github.io',
  role: 'Ph.D. Student in Physics',
  affiliation: 'Peking University',
  location: 'Beijing, China',
  research: 'Heavy-Ion Collisions',
  avatar: '/images/avatar.jpg',
  bio: [
    'I am a Ph.D. student in Physics at Peking University, focusing on heavy-ion collisions.',
    'Outside research, I enjoy building small interactive visualizations, maps, and web utilities through vibe coding — turning ideas and data into playful tools you can explore directly in the browser.',
  ],
  education: [
    {
      degree: 'Ph.D. in Physics',
      institution: 'School of Physics, Peking University',
      period: 'Present',
      detail: 'Research area: Heavy-Ion Collisions',
    },
    {
      degree: 'B.S. in Physics',
      institution: 'Yuanpei College, Peking University',
      period: 'Completed',
    },
  ] satisfies EducationItem[],
  social: [
    {
      label: 'Email',
      href: 'mailto:ji_yutong@stu.pku.edu.cn',
      icon: 'mail',
      external: false,
    },
    {
      label: 'GitHub',
      href: 'https://github.com/Jerton',
      icon: 'github',
      external: true,
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/yutong-ji-72b558256',
      icon: 'linkedin',
      external: true,
    },
  ] satisfies SocialLink[],
  // Toggle sections on whenever content is ready
  features: {
    showNotes: false,
    showPublications: false,
  },
} as const;
