import { ContactPage } from "../../components/ContactPage";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us - ChumaIQ Business Analytics',
  description: 'Get in touch with ChumaIQ. Whether you need help with business analytics, have questions about our platform, or want to learn more about data-driven growth.',
  keywords: 'contact ChumaIQ, business analytics support, Malawi business help, data analytics questions, business growth consultation',
  openGraph: {
    title: 'Contact ChumaIQ - Get Help with Your Business Analytics',
    description: 'Have questions about business data? Need help understanding analytics? We\'re here to help Malawian businesses grow.',
  },
};

export default function Contact() {
  return <ContactPage />;
}