import { FeaturesPage } from "../../components/FeaturesPage";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Features - ChumaIQ Business Analytics',
  description: 'Discover powerful features that help Malawian businesses track sales, understand trends, and grow with confidence. Sales dashboards, visual analytics, and more.',
  keywords: 'business features, sales dashboard, analytics, Malawi, business tools, CSV upload, mobile analytics',
  openGraph: {
    title: 'ChumaIQ Features - Powerful Tools for Business Growth',
    description: 'Sales dashboards, visual analytics, product insights, and more features designed for Malawian businesses.',
  },
};

export default function Features() {
  return <FeaturesPage />;
}