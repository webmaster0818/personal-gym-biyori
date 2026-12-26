import Link from "next/link";
import { site, GYMKURABE } from "@/app/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="footer-name">{site.name}</p>
        <p className="footer-text">
          当サイトは、体の悩みや目的ごとに、公的機関の資料で確認できることを出典と確認日つきで掲載しています。病気や体の状態についての判断は行っていません。気になる症状がある場合は、医師にご相談ください。
        </p>
        <p className="footer-text">
          パーソナルジムの料金や条件の比較は、姉妹サイトの<a href={GYMKURABE + "/"}>ジムくらべ</a>に掲載しています。
        </p>
        <nav aria-label="サイト情報" className="footer-nav">
          <Link href="/unei/">運営者情報</Link>
          <Link href="/henshu-hoshin/">編集方針</Link>
          <Link href="/kojin-joho/">プライバシーポリシー</Link>
        </nav>
        <p className="footer-copy">© {site.name}（運営：{site.operator}）</p>
      </div>
    </footer>
  );
}
