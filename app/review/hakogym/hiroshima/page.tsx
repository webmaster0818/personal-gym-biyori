import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ReviewSummary from "@/components/ReviewSummary";
import StoreGmapBox from "@/components/StoreGmapBox";
import StorePrice from "@/components/StorePrice";
import StoreJsonLd from "@/components/StoreJsonLd";

export const metadata: Metadata = {
  robots: { index: false, follow: true }, // 品質ゲート: 実データ薄のためnoindex(データ拡充後に解除)
  title: "ハコジム 広島店の口コミ・評判",
  description:
    "ハコジム 広島店の口コミ・評判をご紹介します。住所・アクセス・営業時間などの基本情報と、利用者の評価の傾向をご説明します。",
};

const basicInfo = [
  { label: "店舗名", value: "ハコジム 広島店" },
  { label: "エリア", value: "公式サイトに「広島店」という名称の店舗は掲載されていません（2026年12月4日確認）。広島県内の公式掲載店舗は10店舗です" },
  { label: "営業時間", value: "24時間365日（ハコジム公式サイトの案内・予約制）" },
  { label: "電話番号", value: "※公式サイトでご確認ください" },
];

const faqItems = [
  { q: "ハコジム広島店の料金はいくらですか？", a: "公式サイトに「広島店」という名称の店舗は掲載されていません。広島県内の各店舗（広島駅前店など10店舗）の店舗ページでは、月会費4,180円・入会金6,600円・パーソナルトレーニング1時間3,270円（いずれも税込）と案内されています（2026年12月4日確認）。" },
  { q: "ハコジム広島店の営業時間を教えてください。", a: "公式サイトでは、ハコジムは24時間365日オープンで、スマホから予約して来店する仕組みと案内されています。" },
  { q: "ハコジム広島店は体験トレーニングを受けられますか？", a: "公式サイトでは、1ヶ月ハコジム体験（3,300円・税込）と、パーソナルトレーニング1回体験（2,170円・税込）が案内されています（2026年12月4日確認）。" },
  { q: "ハコジム広島店のアクセスを教えてください。", a: "公式サイトに「広島店」という名称の店舗は掲載されていないため、所在地・アクセスは確認できていません。広島県内の公式掲載店舗は、広島駅前店（南区松原町）・八丁堀店（中区八丁堀）・紙屋町店（中区大手町）・庚午店・比治山店・横川店・西原店・千田町店・向洋駅前店・呉中通店の10店舗です（2026年12月4日確認）。" },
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

export default function StorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <StoreJsonLd k="hakogym/hiroshima" storeName="ハコジム 広島店" brandSlug="hakogym" brandName="ハコジム" pageUrl="https://personal-gym-biyori.com/review/hakogym/hiroshima/" mapsSearchUrl="https://www.google.com/maps/search/ハコジム+広島店" />
      <Breadcrumb
        items={[
          { name: "口コミ・レビュー", href: "/#ranking" },
          { name: "ハコジム", href: "/review/hakogym/" },
          { name: "広島店" },
        ]}
      />
      <ReviewSummary gymName="広島店" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">ハコジム 広島店の口コミ・評判</h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月4日</p>
        {/* 2026-12-04: 公式サイトに「広島店」の掲載がないことを注記（削除・noindex変更・301・title変更はしない） */}
        <div className="mb-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-gray-800">
          <p className="font-bold">ご注意：ハコジムの公式サイトに「広島店」という名称の店舗は掲載されていません（2026年12月4日確認）</p>
          <p className="mt-1">当サイトで公式サイトの店舗一覧を確認したところ、広島県内の店舗は広島駅前店（南区松原町）・八丁堀店（中区八丁堀）・紙屋町店（中区大手町）・庚午店・比治山店・横川店・西原店・千田町店・向洋駅前店・呉中通店の10店舗で、「広島店」はありませんでした。このページの情報は以前のものです。ご利用の前に、<a href="https://hacogym.jp/hiroshima" target="_blank" rel="noopener nofollow" className="underline">公式サイトの広島の店舗一覧</a>で店舗をご確認ください。</p>
        </div>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">基本情報</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
              <tbody>
                {basicInfo.map((row) => (
                  <tr key={row.label} className="border-b border-gray-100">
                    <th className="bg-gray-50 px-4 py-3 text-left font-medium text-gray-700 w-32 whitespace-nowrap">{row.label}</th>
                    <td className="px-4 py-3 text-gray-800">{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        {/* CTA ボタン */}
        <div className="mb-10 text-center">
          <Link href="/review/hakogym/" className="inline-block bg-teal-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-teal-700 transition-colors text-sm">総合レビューを見る</Link>
        </div>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">アクセス・地図</h2>
          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <p className="text-gray-600 mb-4">ハコジム 広島店の所在地をGoogleマップで確認できます。</p>
            <a href="https://www.google.com/maps/search/ハコジム+広島店" target="_blank" rel="noopener noreferrer" className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors">Googleマップで見る</a>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">店舗の概要</h2>
          <p className="text-gray-700 leading-relaxed">
            公式サイトに「広島店」という名称の店舗は掲載されていません（2026年12月4日確認）。ハコジムは全部屋カギつきの完全個室・フリーウェイト専門のセルフジムで、広島県内には広島駅前店・八丁堀店・紙屋町店など10店舗があり、全店舗を追加料金なしで利用できます（公式サイトの案内）。
          </p>
        </section>

        
        
        <StorePrice brandSlug="hakogym" brandName="ハコジム" />
<StoreGmapBox k="hakogym/hiroshima" storeName="ハコジム 広島店" brandSlug="hakogym" brandName="ハコジム" mapsSearchUrl="https://www.google.com/maps/search/ハコジム+広島店" />
<section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">よくある質問</h2>
          <div className="space-y-4">
            {faqItems.map((item, i) => (
              <details key={i} className="group bg-gray-50 rounded-lg overflow-hidden">
                <summary className="flex items-center justify-between cursor-pointer px-5 py-4 font-medium text-gray-800 hover:bg-gray-100 transition-colors">
                  <span className="pr-4">{item.q}</span>
                  <span className="text-teal-600 shrink-0 transition-transform group-open:rotate-45">+</span>
                </summary>
                <div className="px-5 pb-4 text-sm text-gray-700 leading-relaxed">{item.a}</div>
              </details>
            ))}
          </div>
        </section>

        <section className="mb-10">
          <div className="bg-teal-50 rounded-lg p-6 text-center space-y-4">
            <p className="font-bold text-gray-800">ハコジムの詳しい口コミ・料金情報はこちら</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/review/hakogym/" className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors">ハコジムの総合レビューを見る</Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
