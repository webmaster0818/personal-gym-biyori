// 運営者情報（/unei/）。運営者の表記はジムくらべ（gymkurabe/app/about/page.tsx・施主 12/11 承認）と旧サイトの運営者情報（main 1f46642 app/about/page.tsx）から取った事実だけを書く。
// 架空の人物・肩書きは書かない（Person の構造化データも付けない）。
import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { site, GYMKURABE } from "@/app/site";

export const metadata: Metadata = {
  title: "運営者情報",
  description: `${site.name}（${site.domain}）の運営者情報です。`,
};

export default function UneiPage() {
  return (
    <>
      <Breadcrumbs items={[{ href: "/unei/", label: "運営者情報" }]} />
      <h1>運営者情報</h1>
      <div className="table-wrap">
        <table>
          <tbody>
            <tr><th scope="row">サイト名</th><td>{site.name}（{site.domain}）</td></tr>
            <tr><th scope="row">運営</th><td>{site.operator}</td></tr>
            <tr><th scope="row">事業内容</th><td>比較情報メディアの企画・運営</td></tr>
            <tr><th scope="row">お問い合わせ</th><td>info@personal-gym-biyori.com</td></tr>
            <tr><th scope="row">姉妹サイト</th><td><a href={GYMKURABE + "/"}>ジムくらべ</a>（gymkurabe.com・パーソナルジムの公式料金・返金保証・解約条件の比較）</td></tr>
          </tbody>
        </table>
      </div>
      <h2>当サイトの役割</h2>
      <p>
        当サイトは、体の悩みや目的ごとに、公的機関の資料で確認できることを整理して掲載しています。ジムのブランドごとの料金や条件の比較は、姉妹サイトのジムくらべに掲載しています。
      </p>
      <p>
        当サイトはプロモーション（PR）を含みます。広告の有無によって、掲載する内容を変えることはありません。掲載内容の考え方は<Link href="/henshu-hoshin/">編集方針</Link>をご覧ください。
      </p>
      <p className="small"><Link href="/kojin-joho/">プライバシーポリシー</Link></p>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: site.operator, url: site.url + "/" }) }} />
    </>
  );
}
