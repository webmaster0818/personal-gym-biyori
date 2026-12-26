import Link from "next/link";
import { site, GYMKURABE } from "./site";
import { themes } from "@/lib/themes";

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>体の悩みと目的から、運動の始め方を確かめる</h1>
        <p className="lead">
          {site.name}は、産後・腰痛・肩こりなど、体の悩みや目的ごとに「公的機関の資料で分かること」をまとめる読み物サイトです。
          数値と記載には、すべて出典と確認日を付けています。
        </p>
      </section>

      <div className="summary">
        <p className="summary-title">当サイトの読み方</p>
        <ul>
          <li>各ページは、厚生労働省の「健康づくりのための身体活動・運動ガイド2023」や国民生活基礎調査などの公的資料をもとに書いています。</li>
          <li>病気や体の状態についての判断は行っていません。痛みや持病がある方、産後の方は、運動を始める前に医師にご相談ください。</li>
          <li>具体的なジムの料金や条件の比較は、姉妹サイトの<a href={GYMKURABE + "/"}>ジムくらべ</a>でご覧いただけます。各ページの最後に、関係するページへのリンクを置いています。</li>
        </ul>
      </div>

      <h2 id="themes">悩み・目的から探す</h2>
      <p>現在公開しているテーマは{themes.filter((t) => t.published).length}件です。ほかのテーマも、公的資料を確認したうえで順次公開します。</p>
      <ul className="theme-grid">
        {themes.map((t) => (
          <li key={t.slug}>
            {t.published ? (
              <Link href={`/nayami/${t.slug}/`} className="theme-card">
                <span className="t">{t.title}</span>
                <span className="d">{t.lead}</span>
              </Link>
            ) : (
              <div className="theme-card soon">
                <span className="t">{t.title}<span className="badge">準備中</span></span>
                <span className="d">{t.lead}</span>
              </div>
            )}
          </li>
        ))}
      </ul>

      <h2>当サイトの方針</h2>
      <p>
        当サイトでは、利用者の体験談・口コミ・星の数による評価・順位付けは掲載していません。人物の紹介や監修者の表示も行っていません。
        情報の集め方は<Link href="/henshu-hoshin/">編集方針</Link>に、運営者は<Link href="/unei/">運営者情報</Link>に掲載しています。
      </p>
    </>
  );
}
