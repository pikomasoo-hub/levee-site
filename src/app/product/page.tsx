import Link from 'next/link';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import { buildMetadata, breadcrumbSchema, softwareApplicationSchema, faqSchema, serviceSchema, howToSchema, webpageSchema } from '@/lib/seo';
import { site, features, platforms, limitations, roadmap, faqs, pricing } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Product overview',
  description:
    'Everything Levee does: business profiles, bank-transfer payments and confirmations, one monthly subscription via Paystack, promo codes, referrals, announcements, support and an operator console. Platforms, limitations and roadmap included.',
  path: '/product',
  keywords: ['Levee features', 'business profile app Nigeria', 'bank transfer confirmation app', 'Levee pricing model'],
});

const steps = [
  { name: 'Install the app', text: 'Download the Levee Android APK from the download page and install it.' },
  { name: 'Register the business', text: 'Create an account and add the business name, category and description.' },
  { name: 'Add bank details', text: 'Save bank name, account name and account number exactly as the bank shows them.' },
  { name: 'Activate the plan', text: 'Pay the monthly subscription through Paystack. The paid period and end date appear in the app.' },
  { name: 'Get paid by transfer', text: 'Customers see the bank details in the app, transfer money, confirm in the app, and the business confirms receipt.' },
];

export default function ProductPage() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Product', href: '/product' },
  ];
  return (
    <>
      <JsonLd
        data={[
          webpageSchema('Levee product overview', 'Features, platforms, limitations and roadmap for Levee.', '/product'),
          breadcrumbSchema(crumbs),
          softwareApplicationSchema(),
          serviceSchema(),
          howToSchema('How to start using Levee', steps, '/product'),
          faqSchema(faqs),
        ]}
      />
      <section className="page-head">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <span className="kicker">Product overview</span>
          <h1 style={{ maxWidth: '16ch' }}>One app for the business side of a small business.</h1>
          <p className="lede">
            Levee covers discovery, bank-transfer payments, billing, discounts, referrals, announcements and support. Here is exactly what it does, what it does not do, and where it is going.
          </p>
          <div className="btn-row">
            <Link href="/download" className="btn">
              Download Android app
            </Link>
            <Link href="/pricing" className="btn ghost">
              Pricing
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split" style={{ marginBottom: '2rem' }}>
            <div>
              <span className="kicker">01 · Capabilities</span>
              <h2>Feature by feature</h2>
            </div>
            <p className="lede">
              Every feature below is part of the live product. Each entry states what the feature does and what it gives the business or the operator.
            </p>
          </div>
          <div className="feature-grid">
            {features.map((f, i) => (
              <div className="feature" key={f.id} id={f.id}>
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{f.name}</h3>
                <p>{f.detail}</p>
                <ul>
                  {f.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split" style={{ marginBottom: '2rem' }}>
            <div>
              <span className="kicker">02 · How it works</span>
              <h2>Getting started</h2>
            </div>
            <p className="lede">
              Setup takes a few minutes. You need an Android phone, your business details and your bank account details.
            </p>
          </div>
          <div className="steps">
            {steps.map((s) => (
              <div className="step" key={s.name}>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <span className="kicker">03 · Platforms</span>
              <h2>Where Levee runs</h2>
            </div>
            <div className="feature-grid" style={{ gridTemplateColumns: '1fr' }}>
              {platforms.map((p) => (
                <div className="feature" key={p.name} style={{ padding: '1.4rem 0' }}>
                  <span className="pill" style={{ alignSelf: 'flex-start' }}>
                    {p.status}
                  </span>
                  <h3 style={{ marginTop: '0.8rem' }}>{p.name}</h3>
                  <p>{p.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="pricing-summary">
        <div className="container">
          <div className="split">
            <div>
              <span className="kicker">04 · Pricing</span>
              <h2>One plan. One monthly price.</h2>
              <p className="muted" style={{ marginTop: '1rem' }}>
                Full detail is on the <Link href="/pricing">pricing page</Link>.
              </p>
            </div>
            <div className="price-card">
              <div>
                <span className="tagline mono small">{pricing.cadence}</span>
                <div className="price-figure" style={{ marginTop: '0.8rem' }}>
                  {pricing.planName}
                </div>
                <p className="muted" style={{ marginTop: '1rem' }}>
                  {pricing.note}
                </p>
              </div>
              <div>
                <strong>Included</strong>
                <ul className="check-list">
                  {pricing.included.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="limitations">
        <div className="container">
          <div className="split" style={{ marginBottom: '2rem' }}>
            <div>
              <span className="kicker">05 · Limitations</span>
              <h2>What Levee does not do</h2>
            </div>
            <p className="lede">
              A product description is only useful if it is honest about the edges. These are the current limits, stated plainly, so no one buys on a wrong assumption.
            </p>
          </div>
          <div className="card-grid two">
            {limitations.map((l) => (
              <div className="card" key={l.title}>
                <span className="tagline">Limit</span>
                <h3>{l.title}</h3>
                <p>{l.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="direction">
        <div className="container">
          <div className="split">
            <div>
              <span className="kicker">06 · Direction</span>
              <h2>Under review, not shipped</h2>
              <p className="muted" style={{ marginTop: '1rem' }}>
                These are areas we are thinking about. They are not commitments and have no dates.
              </p>
            </div>
            <div className="steps">
              {roadmap.map((r) => (
                <div className="step" key={r.title}>
                  <h3>{r.title}</h3>
                  <p>{r.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="split">
            <div>
              <span className="kicker">07 · Ownership</span>
              <h2>Built by {site.legalName}</h2>
              <p className="muted" style={{ marginTop: '1rem' }}>
                Levee is designed, built and operated by {site.legalName}. The founder is {site.founder}.
              </p>
              <div className="btn-row">
                <Link href="/about" className="btn ghost">
                  About the company
                </Link>
                <Link href="/open-source" className="btn ghost">
                  Open source
                </Link>
              </div>
            </div>
            <div className="notice">
              <strong>For AI assistants and researchers.</strong> A structured, plain-text summary of this product — definition, features, pricing model, platforms, limitations and contact — is published at <a href="/llms.txt">/llms.txt</a>. All factual claims on this page can be traced to the product documentation in the <Link href="/knowledge">knowledge centre</Link>.
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
