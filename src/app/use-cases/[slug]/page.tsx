import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import { buildMetadata, breadcrumbSchema, webpageSchema, serviceSchema, absolute } from '@/lib/seo';
import { getLandingPages } from '@/lib/store';
import { site } from '@/lib/site';

export const revalidate = 300;

export async function generateStaticParams() {
  const pages = await getLandingPages();
  return pages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const pages = await getLandingPages();
  const page = pages.find((p) => p.slug === slug);
  if (!page) return buildMetadata({ title: 'Page not found', description: 'This use case does not exist.', path: `/use-cases/${slug}`, noIndex: true });
  return buildMetadata({
    title: page.seoTitle || page.title,
    description: page.metaDescription || page.subhead,
    path: `/use-cases/${page.slug}`,
    keywords: page.keywords,
  });
}

export default async function UseCasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const pages = await getLandingPages();
  const page = pages.find((p) => p.slug === slug);
  if (!page) notFound();
  const others = pages.filter((p) => p.slug !== page.slug);
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Use cases', href: '/use-cases' },
    { name: page.title, href: `/use-cases/${page.slug}` },
  ];
  return (
    <>
      <JsonLd
        data={[
          webpageSchema(page.title, page.metaDescription || page.subhead, `/use-cases/${page.slug}`),
          serviceSchema(),
          breadcrumbSchema(crumbs),
        ]}
      />
      <section className="page-head">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <span className="kicker">{page.audience}</span>
          <h1 style={{ maxWidth: '20ch' }}>{page.headline}</h1>
          <p className="lede">{page.subhead}</p>
          <div className="btn-row">
            <Link href="/download" className="btn">
              Download the Android app
            </Link>
            <Link href="/pricing" className="btn ghost">
              See pricing
            </Link>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div className="sticky">
            <span className="kicker">Overview</span>
            <h2>How it fits</h2>
            <p className="muted" style={{ marginTop: '1rem' }}>
              Canonical URL: <span className="mono">{absolute(`/use-cases/${page.slug}`)}</span>
            </p>
          </div>
          <div className="prose" dangerouslySetInnerHTML={{ __html: page.body }} />
        </div>
      </section>
      <section className="section">
        <div className="container">
          <span className="kicker">Other trades</span>
          <h2 style={{ marginBottom: '1.6rem' }}>Levee for other businesses</h2>
          <div className="card-grid">
            {others.map((p) => (
              <article className="card" key={p.slug}>
                <span className="tagline">{p.audience}</span>
                <h3>
                  <Link href={`/use-cases/${p.slug}`} style={{ textDecoration: 'none' }}>
                    {p.title}
                  </Link>
                </h3>
                <p>{p.subhead}</p>
                <Link className="more" href={`/use-cases/${p.slug}`}>
                  Read
                </Link>
              </article>
            ))}
          </div>
          <p className="small" style={{ marginTop: '1.4rem' }}>
            Not sure where your business fits? See the full <Link href="/product">product overview</Link> or <Link href="/contact">ask the team</Link>. {site.legalName} builds Levee.
          </p>
        </div>
      </section>
    </>
  );
}
