import Link from 'next/link';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import { buildMetadata, breadcrumbSchema, faqSchema, webpageSchema } from '@/lib/seo';
import { pricing, site } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Pricing',
  description:
    'Levee pricing: one monthly plan in Nigerian naira, billed through Paystack. No setup fee, no contract. Promo codes can reduce the price and the referral programme shares the first payment.',
  path: '/pricing',
  keywords: ['Levee price', 'Levee subscription', 'Nigerian business app price'],
});

const pricingFaqs = [
  { q: 'How much is Levee?', a: 'Levee has one monthly plan priced in Nigerian naira. The current price is shown in the app before payment. Levee does not publish a fixed figure here because the plan price can be updated for new payments.' },
  { q: 'Is there a setup fee?', a: 'No. There is no setup fee. You pay the monthly plan.' },
  { q: 'How is the subscription billed?', a: 'Billing is handled by Paystack. Each successful payment creates a paid period with a start and end date shown in the app.' },
  { q: 'Does a price change affect my current period?', a: 'No. A price change applies to new payments only. A period you have already paid for is not changed.' },
  { q: 'Can I get a discount?', a: 'Levee can issue promo codes that take a fixed naira amount or a percentage off, subject to any use limit or expiry date. The referral programme pays a reward to the person who introduces a paying business.' },
];

export default function PricingPage() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Pricing', href: '/pricing' },
  ];
  return (
    <>
      <JsonLd
        data={[
          webpageSchema('Levee pricing', 'Levee has one monthly plan in naira, billed via Paystack.', '/pricing'),
          breadcrumbSchema(crumbs),
          {
            '@context': 'https://schema.org',
            '@type': 'Offer',
            name: pricing.planName,
            description: pricing.note,
            priceCurrency: pricing.currency,
            availability: 'https://schema.org/InStock',
            url: `${site.url}/pricing`,
            seller: { '@id': `${site.url}/#organization` },
          },
          faqSchema(pricingFaqs),
        ]}
      />
      <section className="page-head">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <span className="kicker">Pricing</span>
          <h1>One plan, priced in naira.</h1>
          <p className="lede">No setup fee. No long contract. The plan covers the whole product.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="price-card">
            <div>
              <span className="mono small" style={{ textTransform: 'uppercase', letterSpacing: '0.12em' }}>
                {pricing.planName} · {pricing.cadence}
              </span>
              <div className="price-figure" style={{ marginTop: '1.2rem' }}>
                One monthly price
              </div>
              <p className="muted" style={{ marginTop: '1rem', maxWidth: '34ch' }}>
                {pricing.note}
              </p>
              <p style={{ marginTop: '1.2rem' }}>
                <strong>How to see the current price:</strong> open the Levee app, go to the subscription screen and start checkout. The amount is shown before you confirm payment.
              </p>
              <div className="btn-row">
                <Link href="/download" className="btn">
                  Download the app
                </Link>
              </div>
            </div>
            <div>
              <h3 style={{ marginBottom: '0.4rem' }}>What every plan includes</h3>
              <ul className="check-list">
                {pricing.included.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
              <h3 style={{ margin: '1.8rem 0 0.4rem' }}>Not included</h3>
              <ul className="check-list">
                {pricing.notIncluded.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="notice" style={{ marginTop: '1.5rem' }}>
            <strong>Discounts and referrals.</strong> {pricing.discount}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div>
            <span className="kicker">Billing questions</span>
            <h2>Pricing FAQ</h2>
            <p className="muted" style={{ marginTop: '1rem' }}>
              More billing detail is in <Link href="/knowledge/subscription-and-billing">Subscription and billing</Link>.
            </p>
          </div>
          <div className="faq">
            {pricingFaqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
