import Link from 'next/link';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import { buildMetadata, breadcrumbSchema, webpageSchema } from '@/lib/seo';
import { getArticles } from '@/lib/store';
import { site } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Articles',
  description:
    'Articles from the Levee team on bank-transfer payments, business discovery, referrals and building open, verifiable product software for Nigerian businesses.',
  path: '/blog',
  keywords: ['Levee blog', 'Nigerian business payments articles', 'small business Nigeria'],
});

export default async function BlogPage() {
  const articles = await getArticles();
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Articles', href: '/blog' },
  ];
  const featured = articles.find((a) => a.featured) || articles[0];
  const rest = articles.filter((a) => a.slug !== featured?.slug);
  return (
    <>
      <JsonLd
        data={[
          webpageSchema('Levee articles', 'Articles from the Levee team.', '/blog', {
            '@type': 'Blog',
            blogPost: articles.map((a) => ({
              '@type': 'BlogPosting',
              headline: a.title,
              url: `${site.url}/blog/${a.slug}`,
              datePublished: a.publishedAt,
              dateModified: a.updatedAt,
              author: { '@type': 'Person', name: a.author },
            })),
          }),
          breadcrumbSchema(crumbs),
        ]}
      />
      <section className="page-head">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <span className="kicker">Articles</span>
          <h1>Notes on payments, discovery and trust.</h1>
          <p className="lede">Long-form writing from the team behind Levee. No keyword filler. Every claim is something we can stand behind.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          {featured ? (
            <article className="card" style={{ padding: 'clamp(1.8rem, 4vw, 3rem)', marginBottom: '2rem' }}>
              <span className="tagline">Featured · {featured.category}</span>
              <h2 style={{ maxWidth: '22ch' }}>
                <Link href={`/blog/${featured.slug}`} style={{ textDecoration: 'none' }}>
                  {featured.title}
                </Link>
              </h2>
              <p style={{ fontSize: '1.08rem', maxWidth: '60ch' }}>{featured.excerpt}</p>
              <p className="article-meta" style={{ marginTop: 0 }}>
                <span>{featured.author}</span>
                <time dateTime={featured.publishedAt}>{new Date(featured.publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</time>
                <span>{featured.readingMinutes} min read</span>
              </p>
              <Link className="more" href={`/blog/${featured.slug}`}>
                Read the article
              </Link>
            </article>
          ) : null}
          <div className="card-grid">
            {rest.map((a) => (
              <article className="card" key={a.slug}>
                <span className="tagline">{a.category}</span>
                <h3>
                  <Link href={`/blog/${a.slug}`} style={{ textDecoration: 'none' }}>
                    {a.title}
                  </Link>
                </h3>
                <p>{a.excerpt}</p>
                <p className="article-meta" style={{ marginTop: 0 }}>
                  <time dateTime={a.publishedAt}>{new Date(a.publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</time>
                  <span>{a.readingMinutes} min read</span>
                </p>
                <Link className="more" href={`/blog/${a.slug}`}>
                  Read
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
