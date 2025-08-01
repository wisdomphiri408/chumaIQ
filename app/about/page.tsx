import { AboutPage } from "../../components/AboutPage";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About - ChumaIQ Business Analytics',
  description: 'Meet Wisdom Phiri, founder of ChumaIQ. Learn about our mission to help Malawian businesses understand their data and make smarter decisions for growth.',
  keywords: 'Wisdom Phiri, ChumaIQ founder, Malawian entrepreneur, business analytics, data-driven decisions, business growth Malawi',
  openGraph: {
    title: 'About ChumaIQ - Founded by Wisdom Phiri',
    description: 'Learn about the founder and mission behind ChumaIQ, helping Malawian businesses grow through data insights.',
  },
};

export default function About() {
  return <AboutPage />;
}