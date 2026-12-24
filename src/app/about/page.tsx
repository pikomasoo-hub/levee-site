import Link from 'next/link';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import { buildMetadata, breadcrumbSchema, webpageSchema, organizationSchema } from '@/lib/seo';
import { site, faqs } from '@/lib/site';
import { getRow } from '@/lib/store';

export const metadata: Metadata = buildMetadata({
  title: 'About the company',
  description:
    'Levee is built and operated by Dunes Pathway Inc in Nigeria. Founder Honour Chichebem Oparaoha. Read the company mission, vision, what we believe and how we handle data and trust.',
  path: '/about',
  keywords: ['Dunes Pathway Inc', 'Honour Chichebem Oparaoha', 'Levee founder', 'Nigerian software company'],
});

export const revalidate = 300;

export default async function AboutPage() {
  let brand: Record<string, unknown> | null = null;
  try {
    brand = (await getRow('brand_profile', 'default')) as Record<string, unknown> | null;
  } catch {
    brand = null;
  }
  const brandName = (brand?.name as string) || site.name;
  const brandLegal = (brand?.legalName as string) || site.legalName;
  const brandFounder = (brand?.founder as string) || site.founder;
  const brandEmail = (brand?.email as string) || site.email;
  const brandMission =
    (brand?.mission as string) ||
    'To give every Nigerian business a credible, low-cost digital presence and a dependable way to accept and record bank-transfer payments.';
  const brandVision =
    (brand?.vision as string) ||
    'A market where a customer can find a trusted local business in seconds, pay it without friction, and where both sides can point to the same record afterwards.';
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
  ];
  return (
    <>
      <JsonLd data={[webpageSchema('About Dunes Pathway Inc and Levee', 'Company information, founder, mission and vision.', '/about'), breadcrumbSchema(crumbs), organizationSchema()]} />
      <section className="page-head">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <span className="kicker">Company</span>
          <h1>Built in Nigeria, for businesses that run on bank transfer.</h1>
          <p className="lede">
            Levee is a product of {site.legalName}. We make one thing and try to make it excellent: a clear, dependable digital home for a Nigerian small business.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <dl className="facts">
            <div>
              <dt>Company</dt>
              <dd>{brandLegal}</dd>
            </div>
            <div>
              <dt>Founder</dt>
              <dd>{brandFounder}</dd>
            </div>
            <div>
              <dt>Product</dt>
              <dd>{brandName}</dd>
            </div>
            <div>
              <dt>Based in</dt>
              <dd>Nigeria</dd>
            </div>
          </dl>
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div className="sticky">
            <span className="kicker">Story</span>
            <h2>Why Levee exists</h2>
          </div>
          <div className="prose">
            <p>
              A small Nigerian business does not lack customers. It lacks a tidy place to be found and a clean way to prove a payment happened. Account numbers go out as screenshots. Transfer alerts sit unread among personal messages. When a question comes up later, neither side can find the record.
            </p>
            <p>
              Levee was built to close that gap. A business gets a profile that customers can find by category. Its bank details are saved once and shown consistently. A customer confirms a transfer, the business confirms receipt, and the record stays in one place for both of them.
            </p>
            <p>
              Around that simple loop, {brandLegal} built the tools a platform needs to run fairly: one transparent monthly plan, a referral programme that pays only on a confirmed first payment, promo codes for reach, announcements for service messages and a support queue that actually reaches the team.
            </p>
            <blockquote>Small businesses do not need more software. They need fewer loose ends.</blockquote>
            <h2>Mission</h2>
            <p>{brandMission}</p>
            <h2>Vision</h2>
            <p>{brandVision}</p>
            <h2>What we commit to</h2>
            <ul>
              <li><strong>Honesty in public writing.</strong> We publish only what is live. We never invent ratings, testimonials or customer counts.</li>
              <li><strong>No hidden charges.</strong> One plan, shown before payment. A price change applies to new payments only.</li>
              <li><strong>Clear data boundaries.</strong> Business accounts, payments and support messages are private and never indexed on this website.</li>
              <li><strong>Realistic promises.</strong> Levee increases visibility and organises payments. It does not guarantee sales.</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container two-col">
          <div>
            <span className="kicker">Founder</span>
            <h2>{brandFounder}</h2>
            <p className="muted" style={{ marginTop: '1rem' }}>
              Founder of {brandLegal} and the person behind {brandName}. The product is the result of close work with how Nigerian businesses actually take payments: bank transfer first, records second, everything else after.
            </p>
            <p className="muted">
              For press, partnership or product questions, write to <a href={`mailto:${brandEmail}`}>{brandEmail}</a>.
            </p>
          </div>
          <div>
            <span className="kicker">Support</span>
            <h2>Product limitations</h2>
            <p className="muted" style={{ marginTop: '1rem' }}>
              We publish the limits of the product so expectations stay accurate. Levee does not hold customer money, is Android-only, and is built for Nigeria.
            </p>
            <div className="btn-row">
              <Link href="/product#limitations" className="btn ghost">
                Read limitations
              </Link>
              <Link href="/faq" className="btn ghost">
                Read FAQ
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="callout-dark split">
            <div>
              <span className="kicker" style={{ color: '#d9b37c' }}>
                Contact
              </span>
              <h2>Talk to the team.</h2>
            </div>
            <div>
              <p>Questions about the product, press, open source or partnerships: {site.email}</p>
              <div className="btn-row">
                <Link href="/contact" className="btn" style={{ background: '#f5f2ea', color: '#131713', borderColor: '#f5f2ea' }}>
                  Contact page
                </Link>
              </div>
            </div>
          </div>
          <p className="small" style={{ marginTop: '1.2rem' }}>
            {faqs.length} answers about Levee are published on the <Link href="/faq">FAQ page</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
