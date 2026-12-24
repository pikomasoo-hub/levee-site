import Link from 'next/link';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import { buildMetadata, breadcrumbSchema, webpageSchema } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Contact',
  description: 'Contact Dunes Pathway Inc about Levee: product support, billing questions, press, partnerships, open source and security reports.',
  path: '/contact',
});

export default function ContactPage() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Contact', href: '/contact' },
  ];
  return (
    <>
      <JsonLd
        data={[
          webpageSchema('Contact Levee', 'How to contact Dunes Pathway Inc about Levee.', '/contact'),
          breadcrumbSchema(crumbs),
          {
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            name: 'Contact Levee',
            url: `${site.url}/contact`,
            mainEntity: { '@id': `${site.url}/#organization` },
          },
        ]}
      />
      <section className="page-head">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <span className="kicker">Contact</span>
          <h1>Reach the team.</h1>
          <p className="lede">One address for product support, billing, press and partnerships.</p>
        </div>
      </section>
      <section className="section">
        <div className="container two-col">
          <div>
            <h2>Email</h2>
            <p className="muted" style={{ marginTop: '0.8rem' }}>
              Write to <a href={`mailto:${site.email}`}>{site.email}</a>. Include your business name and the email on your Levee account for a faster answer.
            </p>
            <h3 style={{ marginTop: '2rem' }}>Existing business owners</h3>
            <p className="muted" style={{ marginTop: '0.6rem' }}>
              The fastest route is the support button inside the Levee app. Your request arrives in the same queue, linked to your business record. See <Link href="/knowledge/announcements-and-support">Announcements and support</Link>.
            </p>
            <h3 style={{ marginTop: '2rem' }}>Security reports</h3>
            <p className="muted" style={{ marginTop: '0.6rem' }}>
              Report vulnerabilities privately to <a href={`mailto:${site.email}`}>{site.email}</a>. Do not open a public issue. See the <Link href="/open-source">security policy</Link>.
            </p>
          </div>
          <div>
            <h2>Company</h2>
            <dl className="facts" style={{ gridTemplateColumns: '1fr', marginTop: '1.2rem' }}>
              <div>
                <dt>Legal name</dt>
                <dd>{site.legalName}</dd>
              </div>
              <div>
                <dt>Product</dt>
                <dd>{site.name}</dd>
              </div>
              <div>
                <dt>Founder</dt>
                <dd>{site.founder}</dd>
              </div>
              <div>
                <dt>Country</dt>
                <dd>Nigeria</dd>
              </div>
              <div>
                <dt>Website</dt>
                <dd>{site.url.replace(/^https?:\/\//, '')}</dd>
              </div>
            </dl>
            <div className="notice" style={{ marginTop: '1.5rem' }}>
              <strong>What never to send.</strong> Levee will never ask for your bank password, card PIN, full card number or one-time codes. Do not include them in an email or support request.
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
