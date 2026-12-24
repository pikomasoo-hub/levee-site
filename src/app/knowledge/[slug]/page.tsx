import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import { buildMetadata, breadcrumbSchema, techArticleSchema, absolute } from '@/lib/seo';
import { getKnowledge } from '@/lib/store';
import { site } from '@/lib/site';

export const revalidate = 300;

export async function generateStaticParams() {
  const docs = await getKnowledge();
  return docs.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const docs = await getKnowledge();
  const doc = docs.find((d) => d.slug === slug);
  if (!doc) return buildMetadata({ title: 'Guide not found', description: 'This guide does not exist.', path: `/knowledge/${slug}`, noIndex: true });
  return buildMetadata({
    title: doc.seoTitle || doc.title,
    description: doc.metaDescription || doc.excerpt,
    path: `/knowledge/${doc.slug}`,
    type: 'article',
    published: doc.publishedAt,
    modified: doc.updatedAt,
    authors: [doc.author],
    keywords: doc.tags,
  });
}

export default async function KnowledgeDocPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const docs = await getKnowledge();
  const doc = docs.find((d) => d.slug === slug);
  if (!doc) notFound();
  const related = docs.filter((d) => d.slug !== doc.slug).slice(0, 3);
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Knowledge centre', href: '/knowledge' },
    { name: doc.title, href: `/knowledge/${doc.slug}` },
  ];
  return (
    <>
      <JsonLd
        data={[
          techArticleSchema({
            title: doc.title,
            description: doc.metaDescription || doc.excerpt,
            path: `/knowledge/${doc.slug}`,
            datePublished: doc.publishedAt,
            dateModified: doc.updatedAt,
            author: doc.author,
          }),
          breadcrumbSchema(crumbs),
        ]}
      />
      <article>
        <header className="page-head">
          <div className="container">
            <Breadcrumbs items={crumbs} />
            <span className="kicker">{doc.category}</span>
            <h1 style={{ maxWidth: '22ch' }}>{doc.title}</h1>
            <p className="lede">{doc.excerpt}</p>
            <div className="article-meta">
              <span>By {doc.author}</span>
              <span>
                Updated <time dateTime={doc.updatedAt}>{new Date(doc.updatedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</time>
              </span>
              <span>{doc.readingMinutes} min read</span>
              <span>Product: {site.name}</span>
            </div>
          </div>
        </header>
        <div className="section">
          <div className="container">
            <div className="prose" dangerouslySetInnerHTML={{ __html: doc.body }} />
            <div className="notice" style={{ marginTop: '2.5rem', maxWidth: 720 }}>
              <strong>Was this useful?</strong> Found a mistake or a missing step? <Link href="/contact">Tell the team</Link>. Guides are updated when the product changes, and the date above shows the last review.
            </div>
          </div>
        </div>
      </article>
      <section className="section">
        <div className="container">
          <span className="kicker">Keep reading</span>
          <h2 style={{ marginBottom: '1.6rem' }}>Related guides</h2>
          <div className="card-grid">
            {related.map((d) => (
              <article className="card" key={d.slug}>
                <span className="tagline">{d.category}</span>
                <h3>
                  <Link href={`/knowledge/${d.slug}`} style={{ textDecoration: 'none' }}>
                    {d.title}
                  </Link>
                </h3>
                <p>{d.excerpt}</p>
                <Link className="more" href={`/knowledge/${d.slug}`}>
                  Open guide
                </Link>
              </article>
            ))}
          </div>
          <p className="small" style={{ marginTop: '1.4rem' }}>
            Canonical URL: <span className="mono">{absolute(`/knowledge/${doc.slug}`)}</span>
          </p>
        </div>
      </section>
    </>
  );
}
