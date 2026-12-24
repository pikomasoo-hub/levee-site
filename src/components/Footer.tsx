import Link from 'next/link';
import { LogoMark } from './Logo';
import { site } from '@/lib/site';
import { getArticles, getKnowledge, getLandingPages } from '@/lib/store';

export default async function Footer() {
  const [articles, knowledge, landing] = await Promise.all([getArticles(), getKnowledge(), getLandingPages()]);
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="top">
          <div className="footer-brand">
            <Link href="/" className="logo" aria-label="Levee home">
              <LogoMark />
              <span>Levee</span>
            </Link>
            <p>{site.description}</p>
            <p className="small">
              Operated by {site.legalName}. Founder: {site.founder}.
            </p>
          </div>
          <div className="footer-col">
            <h4>Product</h4>
            <Link href="/product">Overview</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/download">Download APK</Link>
            <Link href="/open-source">Open source</Link>
            <Link href="/changelog">Release notes</Link>
          </div>
          <div className="footer-col">
            <h4>Learn</h4>
            <Link href="/knowledge">Knowledge centre</Link>
            <Link href={`/knowledge/${knowledge[0]?.slug || 'getting-started-with-levee'}`}>Getting started</Link>
            <Link href="/faq">FAQ</Link>
            <Link href="/blog">Articles</Link>
            {landing.slice(0, 2).map((l) => (
              <Link key={l.slug} href={`/use-cases/${l.slug}`}>
                {l.title.replace('Levee for ', 'For ')}
              </Link>
            ))}
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <Link href="/about">About</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/terms">Terms of use</Link>
            <a href="/llms.txt">llms.txt</a>
            <a href="/sitemap.xml">Sitemap</a>
          </div>
        </div>
        <div className="bottom">
          <span>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</span>
          <span>
            {articles.length} articles · {knowledge.length} guides · Built for Nigerian businesses
          </span>
        </div>
      </div>
    </footer>
  );
}
