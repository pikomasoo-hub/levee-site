'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';

type Item = { slug: string; title: string; excerpt: string; category: string; tags: string[] };

export default function KnowledgeSearch({ items, basePath = '/knowledge' }: { items: Item[]; basePath?: string }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const cats = useMemo(() => ['All', ...Array.from(new Set(items.map((i) => i.category)))], [items]);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [items, query, category]);

  return (
    <div>
      <div className="search-box">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search guides, payments, troubleshooting…"
          aria-label="Search the knowledge centre"
        />
      </div>
      <div className="filter-row" style={{ marginTop: '1.4rem' }}>
        <div className="pill-row" role="group" aria-label="Filter by category">
          {cats.map((c) => (
            <button key={c} type="button" className={`pill${category === c ? ' active' : ''}`} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
        </div>
        <span className="small" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? 'result' : 'results'}
        </span>
      </div>
      {filtered.length === 0 ? (
        <div className="notice" style={{ marginTop: '1rem' }}>
          <strong>No results.</strong> Try a shorter word, or clear the category filter. You can also <Link href="/contact">contact the team</Link>.
        </div>
      ) : (
        <div className="card-grid" style={{ marginTop: '1.5rem' }}>
          {filtered.map((item) => (
            <article className="card" key={item.slug}>
              <span className="tagline">{item.category}</span>
              <h3>
                <Link href={`${basePath}/${item.slug}`} style={{ textDecoration: 'none' }}>
                  {item.title}
                </Link>
              </h3>
              <p>{item.excerpt}</p>
              <Link className="more" href={`${basePath}/${item.slug}`}>
                Read
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
