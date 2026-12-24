import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import { buildMetadata, breadcrumbSchema, articleSchema, absolute } from '@/lib/seo';
import { getArticles } from '@/lib/store';
import { site } from '@/lib/site';

export const revalidate = 300;

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const articles = await getArticles();
  const article = articles.find((a) => a.slug === slug);
  if (!article) return buildMetadata({ title: 'Article not found', description: 'This article does not exist.', path: `/blog/${slug}`, noIndex: true });
  return buildMetadata({
    title: article.seoTitle || article.title,
    description: article.metaDescription || article.excerpt,
    path: `/blog/${article.slug}`,
    type: 'article',
    published: article.publishedAt,
    modified: article.updatedAt,
    authors: [article.author],
    keywords: article.tags,
  });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const articles = await getArticles();
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();
  const related = articles.filter((a) => a.slug !== article.slug && (a.category === article.category || a.tags.some((t) => article.tags.includes(t)))).slice(0, 3);
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Articles', href: '/blog' },
    { name: article.title, href: `/blog/${article.slug}` },
  ];
  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            title: article.title,
            description: article.metaDescription || article.excerpt,
            path: `/blog/${article.slug}`,
            datePublished: article.publishedAt,
            dateModified: article.updatedAt,
            author: article.author,
            section: article.category,
            keywords: article.tags,
          }),
          breadcrumbSchema(crumbs),
        ]}
      />
      <article>
        <header className="page-head">
          <div className="container">
            <Breadcrumbs items={crumbs} />
            <span className="kicker">{article.category}</span>
            <h1 style={{ maxWidth: '20ch' }}>{article.title}</h1>
            <p className="lede">{article.excerpt}</p>
            <div className="article-meta">
              <span>By {article.author}</span>
              <span>
                Published <time dateTime={article.publishedAt}>{new Date(article.publishedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</time>
              </span>
              {article.updatedAt !== article.publishedAt ? (
                <span>
                  Updated <time dateTime={article.updatedAt}>{new Date(article.updatedAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</time>
                </span>
              ) : null}
              <span>{article.readingMinutes} min read</span>
            </div>
          </div>
        </header>
        <div className="section">
          <div className="container">
            <div className="prose" dangerouslySetInnerHTML={{ __html: article.body }} />
            <div className="pill-row" style={{ marginTop: '2.5rem' }}>
              {article.tags.map((t) => (
                <span className="pill" key={t}>
                  {t}
                </span>
              ))}
            </div>
            <div className="notice" style={{ marginTop: '2.5rem', maxWidth: 720 }}>
              <strong>About the author.</strong> {article.author} is the founder of {site.legalName}, the company that builds Levee. This article was reviewed against the live product before publication. Questions? <Link href="/contact">Contact the team</Link>.
            </div>
          </div>
        </div>
      </article>
      {related.length > 0 ? (
        <section className="section">
          <div className="container">
            <span className="kicker">Related reading</span>
            <h2 style={{ marginBottom: '1.6rem' }}>More from Levee</h2>
            <div className="card-grid">
              {related.map((a) => (
                <article className="card" key={a.slug}>
                  <span className="tagline">{a.category}</span>
                  <h3>
                    <Link href={`/blog/${a.slug}`} style={{ textDecoration: 'none' }}>
                      {a.title}
                    </Link>
                  </h3>
                  <p>{a.excerpt}</p>
                  <Link className="more" href={`/blog/${a.slug}`}>
                    Read
                  </Link>
                </article>
              ))}
            </div>
            <p className="small" style={{ marginTop: '1.4rem' }}>
              Canonical URL: <span className="mono">{absolute(`/blog/${article.slug}`)}</span>
            </p>
          </div>
        </section>
      ) : null}
    </>
  );
}
