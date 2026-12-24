import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="section">
      <div className="container split">
        <div>
          <span className="kicker">404</span>
          <h1>This page is not here.</h1>
        </div>
        <div>
          <p className="lede">The address may have changed, or the page may never have existed. Try one of these instead.</p>
          <ul className="check-list">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/product">Product overview</Link>
            </li>
            <li>
              <Link href="/knowledge">Knowledge centre</Link>
            </li>
            <li>
              <Link href="/blog">Articles</Link>
            </li>
            <li>
              <Link href="/download">Download the app</Link>
            </li>
          </ul>
          <div className="btn-row">
            <Link href="/" className="btn">
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
