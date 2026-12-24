import Link from 'next/link';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { buildMetadata, faqSchema, softwareApplicationSchema, productSchema, webpageSchema } from '@/lib/seo';
import { site, features, faqs, market, pricing } from '@/lib/site';
import { getArticles, getKnowledge } from '@/lib/store';

export const metadata: Metadata = buildMetadata({
  title: `${site.name} — ${site.tagline}`,
  description: site.description,
  path: '/',
  keywords: ['Levee', 'Nigerian business app', 'bank transfer payments', 'business listing Nigeria', 'Dunes Pathway Inc'],
});

export default async function HomePage() {
  const [articles, knowledge] = await Promise.all([getArticles(), getKnowledge()]);
  const homeFaqs = faqs.slice(0, 6);
  const posts = articles.slice(0, 3);
  const guides = knowledge.slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          webpageSchema(`${site.name} — ${site.tagline}`, site.description, '/', { '@type': 'WebPage', primaryImageOfPage: `${site.url}/opengraph-image` }),
          softwareApplicationSchema(),
          productSchema(),
          faqSchema(homeFaqs),
        ]}
      />

      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="kicker">Dunes Pathway Inc · Nigeria</span>
            <h1>
              A level footing for every <em>Nigerian business.</em>
            </h1>
            <p className="lede" style={{ marginTop: '1.6rem' }}>
              Levee gives a business one place to be found, get paid by bank transfer and keep its records straight — from an Android app, with a web console for the team that runs the platform.
            </p>
            <div className="btn-row">
              <Link href="/download" className="btn">
                Download the Android app
              </Link>
              <Link href="/product" className="btn ghost">
                Explore the product
              </Link>
            </div>
            <p className="small" style={{ marginTop: '1.2rem' }}>
              One monthly plan in naira. Billing by Paystack. No setup fee.
            </p>
          </div>
          <dl className="meta">
            <div>
              <dt>Product</dt>
              <dd>{pricing.planName}</dd>
            </div>
            <div>
              <dt>Platforms</dt>
              <dd>Android app · Web console</dd>
            </div>
            <div>
              <dt>Built by</dt>
              <dd>{site.legalName}</dd>
            </div>
            <div>
              <dt>Website source</dt>
              <dd>MIT licensed</dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="container">
        <dl className="facts">
          <div>
            <dt>Core capabilities</dt>
            <dd>Eight, from profiles to payouts</dd>
          </div>
          <div>
            <dt>Payment rail</dt>
            <dd>Bank transfer, confirmed by both sides</dd>
          </div>
          <div>
            <dt>Pricing</dt>
            <dd>One monthly plan, billed in naira</dd>
          </div>
          <div>
            <dt>Market</dt>
            <dd>39.65M MSMEs in Nigeria<sup className="small">1</sup></dd>
          </div>
        </dl>
        <p className="small" style={{ marginTop: '0.6rem' }}>
          <sup>1</sup> SMEDAN / NBS National Survey of Micro, Small and Medium Enterprises, 2021.
        </p>
      </div>

      <section className="section" id="what-is-levee">
        <div className="container split">
          <div className="sticky">
            <span className="kicker">Definition</span>
            <h2>What Levee is</h2>
          </div>
          <div>
            <p className="lede">
              <strong>Levee is a business platform for Nigerian businesses.</strong> A business registers, publishes a profile in the Levee Android app and saves its bank-transfer details. Customers find the business by category, transfer money to its bank account and confirm the payment. The business confirms receipt.
            </p>
            <p>
              Around that core, Levee runs the commercial side of the platform: a single monthly subscription billed through Paystack, promo codes, a referral programme, in-app announcements, a support queue and an operator console. Levee does not hold customer money. It does not take a cut of a sale. It records what happened so both sides can trust the result.
            </p>
            <div className="two-col" style={{ marginTop: '2.2rem' }}>
              <div>
                <h3>Who it is for</h3>
                <p className="muted" style={{ marginTop: '0.6rem' }}>
                  Restaurants, salons, shops, repairers and service businesses that take bank transfers and want a credible place to be found.
                </p>
              </div>
              <div>
                <h3>What it replaces</h3>
                <p className="muted" style={{ marginTop: '0.6rem' }}>
                  Screenshots of account numbers sent in chat, unfiled transfer alerts and no shared record between the customer and the business.
                </p>
              </div>
            </div>
            <div className="btn-row">
              <Link href="/about" className="btn ghost">
                About the company
              </Link>
              <Link href="/faq" className="btn ghost">
                Read the FAQ
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="features">
        <div className="container">
          <div className="split" style={{ marginBottom: '2.5rem' }}>
            <div>
              <span className="kicker">Capabilities</span>
              <h2>Everything the app does</h2>
            </div>
            <p className="lede">
              Levee is deliberately narrow. Each capability below is live in the product today. Nothing on this list is a mock-up or a wait-list feature.
            </p>
          </div>
          <div className="feature-grid">
            {features.map((f, i) => (
              <div className="feature" key={f.id} id={f.id}>
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{f.name}</h3>
                <p>{f.summary}</p>
                <ul>
                  {f.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p style={{ marginTop: '1.6rem' }}>
            <Link href="/product">Full product overview, including limitations →</Link>
          </p>
        </div>
      </section>

      <section className="section" id="how-it-works">
        <div className="container split">
          <div className="sticky">
            <span className="kicker">How it works</span>
            <h2>From sign-up to a confirmed payment</h2>
            <p className="muted" style={{ marginTop: '1rem' }}>
              Four steps for the business. Two for the customer. No card terminal, no new bank account.
            </p>
          </div>
          <div className="steps">
            <div className="step">
              <h3>Install and register</h3>
              <p>Install the Android APK, create an account and enter the business name, category and description.</p>
            </div>
            <div className="step">
              <h3>Add bank details</h3>
              <p>Save bank name, account name and account number. Customers in the app see them immediately.</p>
            </div>
            <div className="step">
              <h3>Activate the monthly plan</h3>
              <p>Pay through Paystack. The paid period and its end date are shown in the app and the console.</p>
            </div>
            <div className="step">
              <h3>Get found and get confirmed</h3>
              <p>The customer finds the business, transfers money and taps “I have paid”. The business checks its account and confirms receipt.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="opportunity">
        <div className="container">
          <div className="split">
            <div>
              <span className="kicker">Market</span>
              <h2>{market.title}</h2>
            </div>
            <div>
              <p className="lede">{market.summary}</p>
            </div>
          </div>
          <div className="facts" style={{ marginTop: '2.5rem' }}>
            {market.assumptions.map((a) => (
              <div key={a.label}>
                <dt>{a.label}</dt>
                <dd>{a.value}</dd>
              </div>
            ))}
          </div>
          <div className="notice" style={{ marginTop: '1.5rem' }}>
            <strong>How to read this.</strong> {market.note} Sources: {market.assumptions.map((a) => `${a.source}`).join('; ')}.
          </div>
        </div>
      </section>

      <section className="section" id="open-source">
        <div className="container">
          <div className="callout-dark">
            <div className="split">
              <div>
                <span className="kicker" style={{ color: '#d9b37c' }}>
                  Open source
                </span>
                <h2>The product is proprietary. The public site is not.</h2>
              </div>
              <div>
                <p>
                  This website, its knowledge centre and its growth console are released under the MIT licence. The Levee app and its backend stay closed to protect business records, payment state and operator tools. The split lets anyone verify how the public site handles analytics and crawler access, and lets the project outlive any one vendor.
                </p>
                <div className="btn-row">
                  <Link href="/open-source" className="btn" style={{ background: '#f5f2ea', color: '#131713', borderColor: '#f5f2ea' }}>
                    Licence and scope
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="reading">
        <div className="container">
          <div className="split" style={{ marginBottom: '2.2rem' }}>
            <div>
              <span className="kicker">Library</span>
              <h2>Articles and guides</h2>
            </div>
            <p className="lede">Plain writing on payments, discovery and running a small business on Levee.</p>
          </div>
          <div className="card-grid">
            {[...posts, ...guides.slice(0, 2)].slice(0, 5).map((item) => {
              const isPost = 'excerpt' in item && articles.some((a) => a.slug === item.slug && a.id === item.id);
              const href = isPost ? `/blog/${item.slug}` : `/knowledge/${item.slug}`;
              return (
                <article className="card" key={href}>
                  <span className="tagline">{isPost ? `Article · ${item.category}` : `Guide · ${item.category}`}</span>
                  <h3>
                    <Link href={href} style={{ textDecoration: 'none' }}>
                      {item.title}
                    </Link>
                  </h3>
                  <p>{item.excerpt}</p>
                  <Link className="more" href={href}>
                    Read
                  </Link>
                </article>
              );
            })}
          </div>
          <div className="btn-row">
            <Link href="/knowledge" className="btn ghost">
              Knowledge centre
            </Link>
            <Link href="/blog" className="btn ghost">
              All articles
            </Link>
          </div>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="container split">
          <div className="sticky">
            <span className="kicker">Questions</span>
            <h2>Frequently asked</h2>
            <p className="muted" style={{ marginTop: '1rem' }}>
              The same answers are published in <Link href="/faq">structured FAQ format</Link> and in the <Link href="/knowledge">knowledge centre</Link>.
            </p>
          </div>
          <div className="faq">
            {homeFaqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="callout-dark" style={{ display: 'grid', gridTemplateColumns: '1.3fr 0.7fr', gap: '2rem', alignItems: 'center' }}>
            <div>
              <span className="kicker" style={{ color: '#d9b37c' }}>
                Get started
              </span>
              <h2>Put your business on the map.</h2>
              <p>Download the Android package, register your business and add your bank details. It takes a few minutes.</p>
            </div>
            <div className="btn-row" style={{ marginTop: 0, justifyContent: 'flex-end' }}>
              <Link href="/download" className="btn" style={{ background: '#f5f2ea', color: '#131713', borderColor: '#f5f2ea' }}>
                Download APK
              </Link>
              <Link href="/pricing" className="btn ghost" style={{ color: '#f5f2ea', borderColor: 'rgba(245,242,234,.4)' }}>
                See pricing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
