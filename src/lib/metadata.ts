import { Metadata } from 'next';
import { site } from '@/lib/site';

const title = `${site.name} | ${site.jobTitle}`;
//Description for SEO and social media sharing.
const description = `${site.name} is a ${site.jobTitle.toLowerCase()} based in ${site.location}. This is the personal portfolio of ${site.name}, showcasing their work, skills, and projects. Explore the site to learn more about ${site.name}'s work and their contributions to the field of Electrical Engineering.`;
const shortDescription = `${site.jobTitle} based in ${site.location}. This is the personal portfolio of ${site.name}, showcasing their work, skills, and projects. Explore the site to learn more about ${site.name}. `;

export const siteMetadata: Metadata = {
  title: {
    default: title,
    template: `%s | ${site.name}`,
  },
  description,
  keywords: [
    site.name,
    'Research',
    'Electrical Engineering',
    'Portfolio',
    'Machine Learning',
    'Artificial Intelligence',
    'Algorithms',
    'Data Structures',
    'Open Source',
    'Bhubaneswar',
    'Bhilai',
    'Kolkata',
    'Mumbai',
    'Navi Mumbai',
    'Pune',
    'Raipur',
    'India',
    // Add your own keywords here, e.g. 'React', 'Next.js', 'Node.js'
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  metadataBase: new URL(site.url),
  alternates: {
    canonical: './',
  },
  openGraph: {
    title,
    description: shortDescription,
    url: site.url,
    siteName: `${site.name} Portfolio`,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: shortDescription,
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};
