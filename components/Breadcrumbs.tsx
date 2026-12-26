import Link from "next/link";
import { site } from "@/app/site";

export default function Breadcrumbs({ items }: { items: { href: string; label: string }[] }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ href: "/", label: "トップ" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.label,
      item: site.url + it.href,
    })),
  };
  return (
    <nav aria-label="パンくずリスト" className="crumbs">
      <ol>
        <li><Link href="/">トップ</Link></li>
        {items.map((it, i) => (
          <li key={it.href}>{i === items.length - 1 ? <span aria-current="page">{it.label}</span> : <Link href={it.href}>{it.label}</Link>}</li>
        ))}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </nav>
  );
}
