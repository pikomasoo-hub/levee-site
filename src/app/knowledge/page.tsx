import Link from 'next/link';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import KnowledgeSearch from '@/components/KnowledgeSearch';
import { buildMetadata, breadcrumbSchema, webpageSchema } from '@/lib/seo';
import { getKnowledge } from '@/lib/store';

export const metadata: Metadata = buildMetadata({
  title: 'Knowledge centre',
  description:
    'Levee documentation and help: getting started, bank-transfer payments, subscription and billing, promo codes and referrals, announcements, support, troubleshooting and release notes.',
  path: '/knowledge',
  keywords: ['Levee documentation', 'Levee help', 'Levee guides', 'Levee support'],
});

export default async function KnowledgePage() {
  const docs = await getKnowledge();
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Knowledge centre', href: '/knowledge' },
  ];
  return (
    <>
      <JsonLd
        data={[
          webpageSchema('Levee knowledge centre', 'Guides, documentation, tutorials and troubleshooting for Levee.', '/knowledge', {
            '@type': 'CollectionPage',
            hasPart: docs.map((d) => ({ '@type': 'TechArticle', headline: d.title, url: `/knowledge/${d.slug}` })),
          }),
          breadcrumbSchema(crumbs),
        ]}
      />
      <section className="page-head">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <span className="kicker">Knowledge centre</span>
          <h1>Documentation and help.</h1>
          <p className="lede">
            Setup guides, payment rules, billing detail, troubleshooting and release notes — written in plain language and kept in step with the product.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <KnowledgeSearch items={docs.map((d) => ({ slug: d.slug, title: d.title, excerpt: d.excerpt, category: d.category, tags: d.tags }))} />
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div>
            <span className="kicker">Popular topics</span>
            <h2>Start here</h2>
          </div>
          <div>
            <div className="pill-row">
              {['Getting started', 'Payments', 'Troubleshooting', 'Release notes'].map((c) => (
                <span className="pill" key={c}>
                  {c}
                </span>
              ))}
            </div>
            <p className="muted" style={{ marginTop: '1.4rem' }}>
              Cannot find an answer? <Link href="/faq">Read the FAQ</Link> or <Link href="/contact">contact the team</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
