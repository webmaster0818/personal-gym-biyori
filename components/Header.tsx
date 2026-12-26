import Link from "next/link";
import { site } from "@/app/site";

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link href="/" className="logo">
          <span className="logo-mark" aria-hidden="true">び</span>
          <span>{site.name}</span>
        </Link>
        <nav aria-label="サイトメニュー" className="header-nav">
          <Link href="/#themes">悩みから探す</Link>
          <Link href="/henshu-hoshin/">編集方針</Link>
        </nav>
      </div>
    </header>
  );
}
