import Link from 'next/link';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import { buildMetadata, breadcrumbSchema, webpageSchema } from '@/lib/seo';
import { changelog } from '@/lib/content';

export const metadata: Metadata = buildMetadata({
  title: 'Release notes',
  description: 'Levee release notes: what shipped in each version, in plain language, with dates.',
  path: '/changelog',
});

export default function ChangelogPage() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Release notes', href: '/changelog' },
  ];
  return (
    <>
      <JsonLd data={[webpageSchema('Levee release notes', 'Product updates and release notes for Levee.', '/changelog'), breadcrumbSchema(crumbs)]} />
      <section className="page-head">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <span className="kicker">Release notes</span>
          <h1>What shipped, and when.</h1>
          <p className="lede">Only shipped changes are listed. Roadmap items stay on the <Link href="/product#direction">product page</Link>.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          {changelog.map((entry) => (
            <article className="release" key={entry.version}>
              <div>
                <div className="ver">v{entry.version}</div>
                <time className="small mono" dateTime={entry.date}>
                  {new Date(entry.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
                </time>
              </div>
              <div>
                <h2 style={{ fontSize: '1.8rem' }}>{entry.title}</h2>
                <ul className="check-list" style={{ marginTop: '1rem', maxWidth: 680 }}>
                  {entry.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
          <p className="small" style={{ marginTop: '2rem' }}>
            Release notes are also kept in the <Link href="/knowledge/release-notes">knowledge centre</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
