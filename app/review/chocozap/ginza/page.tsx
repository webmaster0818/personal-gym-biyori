import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ReviewSummary from "@/components/ReviewSummary";
import StoreGmapBox from "@/components/StoreGmapBox";
import StorePrice from "@/components/StorePrice";
import StoreJsonLd from "@/components/StoreJsonLd";

export const metadata: Metadata = {
  title: "chocoZAP 銀座店の口コミ・評判",
  description:
    "chocoZAP 銀座店の口コミ・評判をご紹介します。住所・アクセス・営業時間などの基本情報と、利用者の評価の傾向をご説明します。",
};

/* ---------- 基本情報 ---------- */
const basicInfo = [
  { label: "店舗名", value: "chocoZAP 銀座店" },
  { label: "エリア", value: "公式サイトの店舗検索に「銀座店」という名称の店舗は掲載されていません（2026年12月4日確認）。東京都中央区の公式掲載店舗は10店舗です（営業中・当サイト集計）" },
  { label: "営業時間（ブランド標準）", value: "24時間営業（公式サイトに、テナント規制等により24時間営業ではない店舗・休館日がある店舗もあると記載されています）" },
  { label: "電話番号", value: "※公式サイトでご確認ください" },
];

/* ---------- FAQ ---------- */
const faqItems = [
  { q: "chocoZAP銀座店の料金はいくらですか？", a: "chocoZAP銀座店の料金は、月額3,278円（税込）で全店舗通い放題です。入会金・事務手数料は0円です（初回入会に限る。退会後の再入会は再入会金3,000円）。年額プラン（32,780円・税込）もあります（公式の料金ページ・2026年12月4日確認）。" },
  { q: "chocoZAP銀座店の営業時間を教えてください。", a: "公式サイトの店舗検索に「銀座店」という名称の店舗は掲載されていないため、当サイトでは営業時間を確認できていません。chocoZAPは原則24時間営業ですが、一部の店舗は24時間営業ではありません（例：銀座ファイブ店は10:00〜20:00（24時間営業ではありません）・公式の店舗情報・2026年12月4日確認）。" },
  { q: "chocoZAP銀座店は無料カウンセリングを受けられますか？", a: "chocoZAPには、パーソナルジムのような無料カウンセリングの案内はありません。公式のよくある質問では、入館にQRコードが必要なため、登録していない方の見学や体験の利用はできないと案内されています（2026年12月4日確認）。" },
  { q: "chocoZAP銀座店のアクセスを教えてください。", a: "公式サイトの店舗検索に「銀座店」という名称の店舗は掲載されていないため、所在地・アクセスは確認できていません。参考として、公式サイトに掲載されている近隣の店舗は、銀座ファイブ店（東京都中央区銀座5-1 銀座ファイブ 2F・東京メトロ丸ノ内線 銀座駅 C1出口から徒歩1分）、銀座中央通店（東京都港区新橋1-7-11 近鉄銀座中央通りビル2 1F・東京メトロ銀座線 新橋駅 1番出口から徒歩2分）です。" },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

/* ---------- 関連店舗 ---------- */
const relatedStores = [
  { name: "chocoZAP 新宿店", href: "/review/chocozap/shinjuku/" },
  { name: "chocoZAP 渋谷店", href: "/review/chocozap/shibuya/" },
  { name: "chocoZAP 池袋店", href: "/review/chocozap/ikebukuro/" },
  { name: "chocoZAP 福岡店", href: "/review/chocozap/fukuoka/" },
];

export default function StorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <StoreJsonLd k="chocozap/ginza" storeName="chocoZAP 銀座店" brandSlug="chocozap" brandName="chocoZAP" pageUrl="https://personal-gym-biyori.com/review/chocozap/ginza/" mapsSearchUrl="https://www.google.com/maps/search/chocoZAP+銀座店" />
      <Breadcrumb
        items={[
          { name: "口コミ・レビュー", href: "/#ranking" },
          { name: "chocoZAP", href: "/review/chocozap/" },
          { name: "銀座店" },
        ]}
      />
      <ReviewSummary gymName="銀座店" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        {/* ---------- H1 ---------- */}
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          chocoZAP 銀座店の口コミ・評判
        </h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月4日</p>
        {/* 2026-12-04: 公式サイトに「銀座店」の掲載がないことを注記（削除・noindex変更・301・title変更はしない） */}
        <div className="mb-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-gray-800">
          <p className="font-bold">ご注意：chocoZAPの公式サイトに「銀座店」という名称の店舗は掲載されていません（2026年12月4日確認）</p>
          <p className="mt-1">当サイトで公式サイトの店舗検索（営業中2,276店舗）を確認したところ、「銀座店」という名称の店舗はありませんでした。このページの情報は以前のものです。東京都中央区には公式掲載の店舗が10店舗あります。ご利用の前に、<a href="https://chocozap.jp/studios/search/area" target="_blank" rel="noopener nofollow" className="underline">公式の店舗検索</a>で店舗をご確認ください。</p>
          <ul className="mt-2 list-disc pl-5">
            <li><a href="https://chocozap.jp/studios/1193" target="_blank" rel="noopener nofollow" className="underline">chocoZAP 銀座ファイブ店</a>：東京都中央区銀座5-1 銀座ファイブ 2F（東京メトロ丸ノ内線 銀座駅 C1出口から徒歩1分・10:00〜20:00（24時間営業ではありません））</li>
            <li><a href="https://chocozap.jp/studios/701" target="_blank" rel="noopener nofollow" className="underline">chocoZAP 銀座中央通店</a>：東京都港区新橋1-7-11 近鉄銀座中央通りビル2 1F（東京メトロ銀座線 新橋駅 1番出口から徒歩2分・24時間営業）</li>
          </ul>
        </div>

        {/* ---------- 基本情報テーブル ---------- */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">
            基本情報
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
              <tbody>
                {basicInfo.map((row) => (
                  <tr key={row.label} className="border-b border-gray-100">
                    <th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700 w-32 whitespace-nowrap">
                      {row.label}
                    </th>
                    <td className="px-4 py-3 text-gray-800">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        {/* CTA ボタン */}
        <div className="mb-10 text-center">
          <Link href="/review/chocozap/" className="inline-block bg-teal-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-teal-700 transition-colors text-sm">総合レビューを見る</Link>
        </div>

        {/* ---------- Google Map エリア ---------- */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">
            アクセス・地図
          </h2>
          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <p className="text-gray-600 mb-4">
              chocoZAP 銀座店の所在地をGoogleマップで確認できます。
            </p>
            <a
              href="https://www.google.com/maps/search/chocoZAP+銀座店"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors"
            >
              Googleマップで見る
            </a>
          </div>
        </section>

        {/* ---------- 口コミ概要 ---------- */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">
            店舗の概要
          </h2>
          <p className="text-gray-700 leading-relaxed">公式サイトの店舗検索に「銀座店」という名称の店舗は掲載されていません（2026年12月4日確認）。銀座周辺でchocoZAPを利用する場合は、銀座ファイブ店・銀座中央通店など、公式サイトに掲載されている店舗をご確認ください。chocoZAPは月額3,278円（税込）で全国の店舗を利用できます。</p>
        </section>

        
        
        <StorePrice brandSlug="chocozap" brandName="chocoZAP" />
<StoreGmapBox k="chocozap/ginza" storeName="chocoZAP 銀座店" brandSlug="chocozap" brandName="chocoZAP" mapsSearchUrl="https://www.google.com/maps/search/chocoZAP+銀座店" />
{/* ---------- FAQ ---------- */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">
            よくある質問
          </h2>
          <div className="space-y-4">
            {faqItems.map((item, i) => (
              <details
                key={i}
                className="group bg-gray-50 rounded-lg overflow-hidden"
              >
                <summary className="flex items-center justify-between cursor-pointer px-5 py-4 font-medium text-gray-800 hover:bg-gray-100 transition-colors">
                  <span className="pr-4">{item.q}</span>
                  <span className="text-teal-600 shrink-0 transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="px-5 pb-4 text-sm text-gray-700 leading-relaxed">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </section>

        {/* ---------- CTA ---------- */}
        <section className="mb-10">
          <div className="bg-teal-50 rounded-lg p-6 text-center space-y-4">
            <p className="font-bold text-gray-800">
              chocoZAPの詳しい口コミ・料金情報はこちら
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/review/chocozap/"
                className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors"
              >
                chocoZAPの総合レビューを見る
              </Link>
              <a
                href="https://chocozap.jp/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block border border-teal-600 text-teal-600 px-6 py-3 rounded-lg hover:bg-teal-50 transition-colors"
              >
                chocoZAP公式サイト
              </a>
            </div>
          </div>
        </section>

        {/* ---------- 関連店舗 ---------- */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">
            関連店舗
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {relatedStores.map((store) => (
              <Link
                key={store.href}
                href={store.href}
                className="block bg-gray-50 rounded-lg px-4 py-3 text-sm text-teal-700 hover:bg-teal-50 hover:text-teal-800 transition-colors text-center"
              >
                {store.name}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
