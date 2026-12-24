'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { LogoMark } from './Logo';
import { navigation } from '@/lib/site';

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  return (
    <header className="site-header">
      <div className="container inner">
        <Link href="/" className="logo" aria-label="Levee home">
          <LogoMark />
          <span>Levee</span>
        </Link>
        <button className="menu-btn" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen((v) => !v)}>
          {open ? 'Close' : 'Menu'}
        </button>
        <nav id="site-nav" className={`nav${open ? ' open' : ''}`} aria-label="Primary">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href + '/')) ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
          <Link href="/download" className="nav-cta">
            Download app
          </Link>
        </nav>
      </div>
    </header>
  );
}
