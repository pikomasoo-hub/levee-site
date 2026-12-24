import Link from 'next/link';
import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';
import { buildMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = buildMetadata({
  title: 'Terms of use',
  description: 'Terms of use for the Levee website and product operated by Dunes Pathway Inc.',
  path: '/terms',
});

export default function TermsPage() {
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Terms of use', href: '/terms' },
  ];
  return (
    <>
      <section className="page-head">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <span className="kicker">Legal</span>
          <h1>Terms of use</h1>
          <p className="lede">Last reviewed: 24 December 2026. By using this website or the Levee product you agree to these terms.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="prose">
            <h2>1. The service</h2>
            <p>
              Levee is a business platform operated by {site.legalName}. It lets a business publish a profile in the Levee app, show bank-transfer details to customers, confirm payments and manage its subscription. Levee does not hold customer funds and does not process card payments on behalf of a business.
            </p>
            <h2>2. Accounts</h2>
            <p>
              You must give accurate business and bank details and keep them current. You are responsible for keeping your login details private and for activity on your account. Only platform administrators may use the Levee admin console.
            </p>
            <h2>3. Payments and subscription</h2>
            <p>
              Levee charges one monthly plan in naira, billed through Paystack. The price is shown before payment. A price change applies to new payments only; a period already paid is not changed. Customer payments are transfers made directly between the customer and the business.
            </p>
            <h2>4. Acceptable use</h2>
            <ul>
              <li>Do not use Levee to mislead customers, impersonate another business or take payment for goods you do not intend to supply.</li>
              <li>Do not attempt to access another business&rsquo;s records or probe the platform without permission.</li>
              <li>Do not abuse promo codes, referrals or the support queue.</li>
            </ul>
            <p>We may suspend a business that breaks these rules, and will tell you why through support where we can.</p>
            <h2>5. No guarantee of sales</h2>
            <p>
              Levee gives your business visibility and a clear payment record. It does not guarantee views, customers, income or referral earnings. Market figures quoted on this site describe opportunity, not forecasts.
            </p>
            <h2>6. Availability</h2>
            <p>
              We aim to keep the service available and may perform maintenance. Announcements in the app give notice where possible. We are not liable for interruptions beyond our reasonable control.
            </p>
            <h2>7. Open source</h2>
            <p>
              The source code of this public website is released under the MIT licence as described on the <Link href="/open-source">open source page</Link>. The Levee product application is proprietary.
            </p>
            <h2>8. Contact</h2>
            <p>
              Questions about these terms can be sent to <a href={`mailto:${site.email}`}>{site.email}</a> or through the <Link href="/contact">contact page</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
