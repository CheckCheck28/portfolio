// Single source of truth for your personal details.
// Edit this file first - the rest of the site reads from it.

export const site = {
  name: 'Archit Pasayat',
  firstName: 'Archit',
  lastName: 'Pasayat',
  // Your name in other languages, shown in the footer. Add, remove or reorder freely.
  // lang = language code: hi = Hindi, or = Odia, bn = Bengali. Set to [] to hide the whole row.
  localizedNames: [
    { lang: 'hi', text: 'अर्च्चित पशायत' },
    { lang: 'or', text: 'ଅର୍ଚ୍ଚିତ ପଶାୟତ' },
    { lang: 'bn', text: 'অর্চ্চিত পশায়ত' },
  ],
  handle: 'yourhandle',
  brand: 'yourname.dev',
  email: 'you@example.com',
  location: 'Your Country',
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
