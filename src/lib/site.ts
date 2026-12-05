// Single source of truth for your personal details.
// Edit this file first - the rest of the site reads from it.

export const site = {
  name: 'Archit Pasayat',
  firstName: 'Archit',
  lastName: 'Pasayat',
  // Your name written in Hindi (Devanagari), shown large in the footer. Set to '' to hide it.
  nameHindi: 'अर्च्चित पशायत',
  handle: 'yourhandle',
  brand: 'yourname.dev',
  email: 'architpasayat28@gmail.com',
  location: 'India',
  // IANA time zone for the footer clock, e.g. 'America/New_York', 'Europe/London', 'Asia/Kolkata'
  timeZone: 'IST',
  timeZoneLabel: 'India/Bhubaneswar',
  url: 'https://your-domain.example.com',
  jobTitle: 'Student',
  tagline: 'One-line tagline about what you build and who you build it for.',
  roles: [
    'Your Primary Role',
    'Your Secondary Role',
    'Your Specialty',
    'Open to Work',
  ],
} as const;

export type SocialKey = 'github' | 'linkedin' | 'instagram' | 'source';

export const socials: Record<SocialKey, { label: string; href: string }> = {
  github: { label: 'GitHub', href: 'https://github.com/your-username' },
  linkedin: { label: 'LinkedIn', href: 'https://linkedin.com/in/your-username' },
  instagram: { label: 'Instagram', href: 'https://instagram.com/your-username' },
  source: { label: 'Source Code', href: 'https://github.com/your-username/your-portfolio-repo' },
};

export const socialList: Array<{ label: string; href: string }> = [
  socials.linkedin,
  socials.instagram,
  socials.github,
  socials.source,
];

export const navLinks = [
  { name: 'Home', href: '/#top', menuOnly: true },
  { name: 'About', href: '/#about' },
  { name: 'Services', href: '/#services' },
  { name: 'Work', href: '/#projects' },
  { name: 'Contact', href: '/#contact' },
] as const;
