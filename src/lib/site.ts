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
  handle: 'architpasayat',
  brand: 'architpasayat.dev',
  email: 'architpasayat28@gmail.com',
  location: 'Odisha, India',
  // IANA time zone for the footer clock, e.g. 'America/New_York', 'Europe/London', 'Asia/Kolkata'
  timeZone: 'Asia/Kolkata',
  timeZoneLabel: 'Bhubaneswar, IST',
  url: 'https://your-domain.example.com',
  jobTitle: 'Electrical Engineering Student',
  tagline: 'Currently pursuing Bachelor of Technology in Electrical Engineering at Indian Institute of Technology, Bhilai.',
  roles: [
    'Electrical Engineering',
    'Machine Learning',
    'Cyclone Forecasting',
    'Algorithms and Data Structures',
    'Open to Internship Opportunities',
  ],
} as const;

export type SocialKey = 'github' | 'linkedin' | 'codeforces' | 'leetcode';

export const socials: Record<SocialKey, { label: string; href: string }> = {
  github: { label: 'GitHub', href: 'https://github.com/CheckCheck28' },
  linkedin: { label: 'LinkedIn', href: 'https://www.linkedin.com/in/archit-pasayat857/' },
  codeforces: { label: 'Codeforces', href: 'https://codeforces.com/profile/Blaze_Dragon123' },
  leetcode: { label: 'LeetCode', href: 'https://leetcode.com/u/BlazingGun111/' },
};

export const socialList: Array<{ label: string; href: string }> = [
  socials.linkedin,
  socials.codeforces,
  socials.github,
  socials.leetcode,
];

export const navLinks = [
  { name: 'Home', href: '/#top', menuOnly: true },
  { name: 'About', href: '/#about' },
  { name: 'Achievements', href: '/#achievements' },
  { name: 'Work', href: '/#projects' },
  { name: 'Contact', href: '/#contact' },
] as const;
