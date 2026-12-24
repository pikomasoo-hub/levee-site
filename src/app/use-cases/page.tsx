import Link from 'next/link';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import { buildMetadata, breadcrumbSchema, webpageSchema } from '@/lib/seo';
import { getLandingPages } from '@/lib/store';

export const metadata: Metadata = buildMetadata({
  title: 'Use cases',
  description: 'How different Nigerian businesses use Levee: restaurants and food vendors, salons and personal care, retail shops, and service businesses and repairers.',
  path: '/use-cases',
});

export default async function UseCasesIndex() {
  const pages = await getLandingPages();
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Use cases', href: '/use-cases' },
  ];
  return (
    <>
      <JsonLd data={[webpageSchema('Levee use cases', 'How Levee fits different kinds of Nigerian businesses.', '/use-cases'), breadcrumbSchema(crumbs)]} />
      <section className="page-head">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <span className="kicker">Use cases</span>
          <h1>One product, fitted to the way you trade.</h1>
          <p className="lede">Levee does the same core job for every business. These pages show how that job looks in different trades.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="card-grid two">
            {pages.map((p) => (
              <article className="card" key={p.slug}>
                <span className="tagline">{p.audience}</span>
                <h3>
                  <Link href={`/use-cases/${p.slug}`} style={{ textDecoration: 'none' }}>
                    {p.title}
                  </Link>
                </h3>
                <p>{p.subhead}</p>
                <Link className="more" href={`/use-cases/${p.slug}`}>
                  Read the use case
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
