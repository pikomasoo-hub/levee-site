import Link from 'next/link';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import { buildMetadata, breadcrumbSchema, webpageSchema } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Open source',
  description:
    'The Levee website and its growth console are open source under the MIT licence. The product app is proprietary. Read the scope, licence, contribution rules and security policy.',
  path: '/open-source',
  keywords: ['Levee open source', 'Levee license', 'MIT licence website', 'Levee GitHub'],
});

const MIT_TEXT = `MIT License

Copyright (c) ${new Date().getFullYear()} ${site.legalName}

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`;

export default function OpenSourcePage() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Open source', href: '/open-source' },
  ];
  return (
    <>
      <JsonLd data={[webpageSchema('Levee open source', 'Open source scope, MIT licence, contributions and security policy.', '/open-source'), breadcrumbSchema(crumbs)]} />
      <section className="page-head">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <span className="kicker">Open source</span>
          <h1>The public site is open. The product stays closed.</h1>
          <p className="lede">
            Levee is split into two parts with two different jobs. The product protects business records and payment state. The public website explains the product and tracks referrals to public pages — and it is released under the MIT licence.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="split" style={{ marginBottom: '2rem' }}>
            <div>
              <span className="kicker">Scope</span>
              <h2>What is open</h2>
            </div>
            <div className="card-grid two">
              <div className="card">
                <span className="tagline">MIT licence</span>
                <h3>Open</h3>
                <ul className="check-list" style={{ marginTop: 0 }}>
                  <li>Public pages and documentation site</li>
                  <li>Knowledge centre and articles</li>
                  <li>SEO, structured data and sitemap code</li>
                  <li>Admin console for content and growth</li>
                  <li>Referral tracking library</li>
                </ul>
              </div>
              <div className="card">
                <span className="tagline">Proprietary</span>
                <h3>Closed</h3>
                <ul className="check-list" style={{ marginTop: 0 }}>
                  <li>Levee Android app</li>
                  <li>Backend functions and payment logic</li>
                  <li>Business and account database</li>
                  <li>Operator tools for payouts and suspension</li>
                  <li>Paystack and banking integrations</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="notice">
            <strong>Why the split?</strong> Opening the site lets anyone verify how it treats analytics and crawlers, and lets the community improve documentation. Keeping the product closed protects the data of every business on the platform. Nothing in the open part contains business data, credentials or customer records.
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div className="sticky">
            <span className="kicker">Licence</span>
            <h2>The MIT licence</h2>
            <p className="muted" style={{ marginTop: '1rem' }}>
              Short, permissive and familiar. Keep the copyright notice and the warranty disclaimer when you reuse the code. A copy is included in the repository as <code className="mono">LICENSE</code>.
            </p>
          </div>
          <pre className="mono" style={{ background: '#131713', color: '#e9e5da', padding: '1.5rem', overflowX: 'auto', fontSize: '0.8rem', lineHeight: 1.6, margin: 0 }}>{MIT_TEXT}</pre>
        </div>
      </section>
      <section className="section">
        <div className="container two-col">
          <div>
            <h2>Contributing</h2>
            <p className="muted" style={{ marginTop: '0.8rem' }}>
              Contributions to the public site are welcome. Keep them focused and factual.
            </p>
            <ul className="check-list">
              <li>Fork the repository and work on a branch.</li>
              <li>Keep product claims accurate. Do not invent statistics, reviews or ratings.</li>
              <li>Run the build (<code className="mono">npm run build</code>) before opening a pull request.</li>
              <li>Describe what changed and why in the pull request.</li>
              <li>By contributing you agree your change is released under the MIT licence.</li>
            </ul>
          </div>
          <div>
            <h2>Security policy</h2>
            <p className="muted" style={{ marginTop: '0.8rem' }}>
              If you find a security problem in the public site or the product, report it privately to <a href={`mailto:${site.email}`}>{site.email}</a>. Do not open a public issue for a vulnerability.
            </p>
            <ul className="check-list">
              <li>Include the affected page or feature and the steps to reproduce.</li>
              <li>Do not access, change or download data that is not yours.</li>
              <li>Give the team a reasonable time to fix the issue before publishing details.</li>
              <li>Levee will confirm receipt and keep you updated on the fix.</li>
            </ul>
            <p className="small" style={{ marginTop: '1.2rem' }}>
              No account data, payment records or admin credentials appear in the public site code. Report anything that looks like an exposure immediately.
            </p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div>
            <span className="kicker">Reuse</span>
            <h2>Use the site for your own product</h2>
          </div>
          <div>
            <p className="lede">Company name, product description, features and contact details sit in one configuration file. Fork the repository, edit the configuration and deploy.</p>
            <div className="btn-row">
              <Link href="/contact" className="btn ghost">
                Ask about the repository
              </Link>
              <Link href="/blog/why-we-open-sourced-the-levee-website" className="btn ghost">
                Read why we opened it
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
