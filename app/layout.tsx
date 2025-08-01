import type { Metadata } from "next";
import "./globals.css";



export const metadata: Metadata = {
  title: 'ChumaIQ - Business Analytics for Malawian SMEs',
  description: 'Simple analytics for real growth. No guesswork. Just clarity. Empowering small businesses in Malawi with data-driven insights.',
  keywords: 'business analytics, Malawi, small business, sales tracking, data insights, data analytics, SME growth, ChumaIQ, Malawian business, sales trends, business intelligence, data-driven decisions',
  authors: [{ name: 'ChumaIQ Team' }],
  openGraph: {
    title: 'ChumaIQ - Your business speaks. ChumaIQ helps you listen.',
    description: 'Simple analytics for real growth. Track sales, understand trends, and grow your Malawian business with confidence.',
    type: 'website',
    locale: 'en_MW',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ChumaIQ - Business Analytics for Malawian SMEs',
    description: 'Simple analytics for real growth. No guesswork. Just clarity.',
  },
}


export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#FF4500" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
