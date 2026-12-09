import { Metadata } from 'next';
import { site } from '@/lib/site';

const title = `${site.name} | ${site.jobTitle}`;
//Description for SEO and social media sharing.
const description = `${site.name} is an Electrical Engineering undergraduate at IIT Bhilai from ${site.location}. Portfolio of machine learning projects including Cyclone Forecast Lab, a global tropical cyclone track and intensity forecaster, plus research at HBCSE-TIFR as an NIUS Physics scholar.`;
const shortDescription = `Electrical Engineering undergraduate at IIT Bhilai working on machine learning and cyclone forecasting. Projects, research and achievements of ${site.name}.`;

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
    'Cyclone Forecasting',
    'Weather Forecasting',
    'XGBoost',
    'Intrusion Detection',
    'IIT Bhilai',
    'NIT Durgapur',
    'NIUS',
    'HBCSE',
    'TIFR',
    'Bhubaneswar',
    'Bhilai',
    'Kolkata',
    'Mumbai',
    'Navi Mumbai',
    'Pune',
    'Raipur',
    'India',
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
