import type { Metadata, Viewport } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Tracker from '@/components/Tracker';
import { site } from '@/lib/site';
import { organizationSchema, websiteSchema } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.founder }],
  creator: site.legalName,
  publisher: site.legalName,
  category: 'Business software',
  alternates: { canonical: site.url },
  openGraph: {
    title: `${site.name} — ${site.tagline}`,
    description: site.shortDescription,
    url: site.url,
    siteName: site.name,
    locale: site.locale,
    type: 'website',
    images: [{ url: `${site.url}/opengraph-image`, width: 1200, height: 630, alt: `${site.name}` }],
  },
  twitter: { card: 'summary_large_image', title: site.name, description: site.shortDescription, images: [`${site.url}/opengraph-image`] },
  icons: { icon: '/icon.svg', apple: '/icon.svg' },
  other: { 'theme-color': '#131713' },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#131713' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG">
      <body>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Tracker />
      </body>
    </html>
  );
}
