import { Metadata } from 'next';
import { site } from '@/lib/site';

const title = `${site.name} | ${site.jobTitle}`;
const description = `${site.name} is a ${site.jobTitle.toLowerCase()} based in ${site.location}. Replace this with a short sentence about the kind of work you do.`;
const shortDescription = `${site.jobTitle} based in ${site.location}. Replace this with a short summary of what you build.`;

export const siteMetadata: Metadata = {
  title: {
    default: title,
    template: `%s | ${site.name}`,
  },
  description,
  keywords: [
    site.name,
    'Web Developer',
    'Full Stack Developer',
    'Portfolio',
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
