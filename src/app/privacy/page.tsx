import Link from 'next/link';
import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import { buildMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Privacy policy',
  description: 'How Dunes Pathway Inc handles data on the Levee website and in the Levee product.',
  path: '/privacy',
});

export default function PrivacyPage() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Privacy policy', href: '/privacy' },
  ];
  return (
    <>
      <section className="page-head">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <span className="kicker">Legal</span>
          <h1>Privacy policy</h1>
          <p className="lede">Last reviewed: 24 December 2026. This policy covers this website and the Levee product operated by {site.legalName}.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="prose">
            <h2>1. Who we are</h2>
            <p>
              {site.legalName} (&ldquo;Levee&rdquo;, &ldquo;we&rdquo;) operates this public website and the Levee Android app and admin console. For privacy questions, contact <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
            <h2>2. What this website collects</h2>
            <p>
              This website does not ask you to create an account and does not set advertising cookies. To understand how visitors find us, it records a small, first-party event when you open a public page: the page path, the referring address, a derived source label (for example &ldquo;google&rdquo;, &ldquo;chatgpt&rdquo; or &ldquo;direct&rdquo;) and campaign parameters if they appear in the link. These events carry no name, email address or account identifier, and are stored on our own servers. They are not sold or shared with advertisers.
            </p>
            <h2>3. What the product collects</h2>
            <p>
              If you register a business in the Levee app, we process the details you provide: account email, business name, category, description, bank details you choose to display, payment references and subscription status, referral records and support messages. Payment card details are handled by Paystack and are not stored by Levee.
            </p>
            <h2>4. How we use data</h2>
            <ul>
              <li>To provide and secure the service, including confirming payments and managing subscriptions.</li>
              <li>To answer support requests and send service announcements.</li>
              <li>To operate the referral programme and prevent misuse.</li>
              <li>To measure visits to our public pages in aggregate.</li>
            </ul>
            <h2>5. What is public</h2>
            <p>
              Only product information, documentation and articles are public and indexed by search engines. Business accounts, dashboards, payment records and support messages are private. They are not published on this website and are not made available to search or AI crawlers.
            </p>
            <h2>6. Sharing</h2>
            <p>
              We share data only with service providers needed to run the product — for example Supabase for database hosting, Vercel for site hosting and Paystack for payment processing — and where the law requires it. We do not sell personal data.
            </p>
            <h2>7. Retention and your rights</h2>
            <p>
              Account and payment records are kept while the business uses Levee and for as long as needed to meet legal and accounting duties. You can ask for a copy of your data, a correction, or deletion of your account by writing to <a href={`mailto:${site.email}`}>{site.email}</a>. We will verify the request against the account before acting.
            </p>
            <h2>8. Changes</h2>
            <p>
              If this policy changes, the review date at the top changes and material changes are noted on this page or in the app. Questions about privacy can be sent through the <Link href="/contact">contact page</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
