import Link from 'next/link';
import { existsSync } from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import Breadcrumbs from '@/components/Breadcrumbs';
import { buildMetadata, breadcrumbSchema, howToSchema, webpageSchema } from '@/lib/seo';
import { site } from '@/lib/site';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = buildMetadata({
  title: 'Download the Android app',
  description:
    'Download the Levee Android app (APK) to register your business, add bank-transfer details and confirm customer payments. Installation steps and version notes included.',
  path: '/download',
  keywords: ['Levee APK', 'Levee download', 'Levee Android app', 'Levee app Nigeria'],
});

const APK_VERSION = '1.4.0';
const APK_SIZE = '20.6 MB (21,581,252 bytes)';
const APK_SHA256 = '805adb45a087715cc42b0f3262505618b2934b74bb57f2a9126eb2c8aa4ba627';
const STORE_URL = 'https://dunes-pathway.vercel.app/store/levee';

const installSteps = [
  { name: 'Download the APK', text: 'Tap the download button on this page to save the Levee Android package.' },
  { name: 'Allow the install', text: 'If Android asks, allow your browser or file manager to install unknown apps for this file only.' },
  { name: 'Open Levee', text: 'Open the installed app, sign in or create an account and register your business.' },
];

export default function DownloadPage() {
  const localApk = path.join(process.cwd(), 'public', 'downloads', 'levee.apk');
  const externalApk = process.env.NEXT_PUBLIC_APK_URL || '';
  const available = Boolean(externalApk) || existsSync(localApk);
  const href = externalApk || '/downloads/levee.apk';
  const crumbs = [
    { name: 'Home', href: '/' },
    { name: 'Download', href: '/download' },
  ];
  return (
    <>
      <JsonLd
        data={[
          webpageSchema('Download Levee for Android', 'Download the Levee Android APK.', '/download', {
            '@type': 'WebPage',
            mainEntity: {
              '@type': 'SoftwareApplication',
              name: site.name,
              operatingSystem: 'Android',
              applicationCategory: 'BusinessApplication',
              softwareVersion: APK_VERSION,
              fileSize: '21581252',
              identifier: `sha256:${APK_SHA256}`,
              downloadUrl: site.apkUrl,
              offers: { '@type': 'Offer', priceCurrency: 'NGN', availability: 'https://schema.org/InStock' },
            },
          }),
          breadcrumbSchema(crumbs),
          howToSchema('How to install Levee on Android', installSteps, '/download'),
        ]}
      />
      <section className="page-head">
        <div className="container">
          <Breadcrumbs items={crumbs} />
          <span className="kicker">Download</span>
          <h1>Levee for Android.</h1>
          <p className="lede">The owner app is distributed as an Android package (APK). Install it, register your business and add your bank details.</p>
        </div>
      </section>
      <section className="section">
        <div className="container two-col">
          <div>
            <h2>Levee {APK_VERSION} for Android</h2>
            <p className="muted" style={{ marginTop: '0.8rem' }}>
              Package type: APK · Platform: Android · Price of app: free to install; the business plan is billed monthly in the app.
            </p>
            {available ? (
              <p className="small" style={{ marginTop: '0.6rem' }}>
                Version {APK_VERSION} · Size {APK_SIZE}
                <br />
                SHA-256: <code className="mono" style={{ wordBreak: 'break-all' }}>{APK_SHA256}</code>
              </p>
            ) : null}
            {available ? (
              <div className="btn-row">
                <a className="btn" href={href} download={href.endsWith('.apk') ? 'levee.apk' : undefined}>
                  Download APK
                </a>
                {externalApk && existsSync(localApk) ? (
                  <a className="btn ghost" href="/downloads/levee.apk" download="levee.apk">
                    Local mirror
                  </a>
                ) : null}
              </div>
            ) : (
              <div className="notice" style={{ marginTop: '1.4rem' }}>
                <strong>The APK file is not attached to this deployment yet.</strong> The download route is ready: place the signed build at <code className="mono">public/downloads/levee.apk</code> or set <code className="mono">NEXT_PUBLIC_APK_URL</code> to the hosted file, then redeploy. No placeholder file is served in its place.
              </div>
            )}
            <h3 style={{ marginTop: '2.2rem' }}>What you need</h3>
            <ul className="check-list">
              <li>An Android phone with the current Levee release supported.</li>
              <li>Your business name, category and a short description.</li>
              <li>Your bank name, account name and account number.</li>
            </ul>
          </div>
          <div>
            <h3>How to install</h3>
            <div className="steps" style={{ marginTop: '1rem' }}>
              {installSteps.map((s) => (
                <div className="step" key={s.name} style={{ gridTemplateColumns: '48px 1fr' }}>
                  <h3>{s.name}</h3>
                  <p>{s.text}</p>
                </div>
              ))}
            </div>
            <div className="notice" style={{ marginTop: '1.4rem' }}>
              <strong>Stay safe.</strong> Only install the Levee APK from this page or the official link shared by {site.legalName}. Levee will never ask for your bank password, card PIN or one-time codes. See <Link href="/knowledge/troubleshooting-common-issues">troubleshooting</Link> if the install fails.
            </div>
            <p className="small" style={{ marginTop: '1.2rem' }}>
              Levee is also listed on the{' '}
              <a href={STORE_URL} rel="noopener noreferrer">
                {site.legalName} App Store
              </a>
              . After you install, compare the SHA-256 checksum above with your downloaded file.
            </p>
            <p className="small" style={{ marginTop: '1.2rem' }}>
              No iOS build is available. The operator console runs in a browser at <a href={site.appUrl} rel="noopener noreferrer">levee-brown.vercel.app</a>.
            </p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="container split">
          <div>
            <span className="kicker">Next step</span>
            <h2>After you install</h2>
          </div>
          <div>
            <p className="lede">Follow the setup guide to register your business, save bank details and activate your first month.</p>
            <div className="btn-row">
              <Link href="/knowledge/getting-started-with-levee" className="btn">
                Getting started guide
              </Link>
              <Link href="/faq" className="btn ghost">
                Read the FAQ
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
