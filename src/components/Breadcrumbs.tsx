import Link from 'next/link';

export default function Breadcrumbs({ items }: { items: { name: string; href: string }[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        {items.map((item, i) => (
          <li key={item.href}>
            {i === items.length - 1 ? <span aria-current="page">{item.name}</span> : <Link href={item.href}>{item.name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
