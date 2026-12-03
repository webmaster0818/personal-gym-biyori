import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ReviewSummary from "@/components/ReviewSummary";
import StoreGmapBox from "@/components/StoreGmapBox";
import StorePrice from "@/components/StorePrice";
import StoreJsonLd from "@/components/StoreJsonLd";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  title: "CoCoDakara 渋谷店の口コミ・評判",
  description:
    "CoCoDakara 渋谷店の口コミ・評判をご紹介します。住所・アクセス・営業時間などの基本情報と、利用者の評価の傾向をご説明します。",
};

const basicInfo = [
  { label: "店舗名", value: "CoCoDakara 渋谷店" },
  { label: "エリア", value: "公式サイトに渋谷店の掲載はありません（公式サイトに掲載されている店舗は麻布十番店（東京都港区東麻布2丁目22-5 ベルス麻布3階）のみ・2026年12月3日確認）" },
  { label: "営業時間", value: "※公式サイトでご確認ください" },
  { label: "電話番号", value: "※公式サイトでご確認ください" },
];

const faqItems = [
  { q: "CoCoDakara渋谷店の料金はいくらですか？", a: "公式サイトに渋谷店の掲載がないため（2026年12月3日確認）、当サイトでは渋谷店の料金を確認できていません。公式の料金ページ（麻布十番店）では、1回50分の月4回プランが39,600円、月8回プランが77,440円、都度払いが1回10,780円です（いずれも税込）。" },
  { q: "CoCoDakara渋谷店は無料カウンセリングを受けられますか？", a: "公式サイトに渋谷店の掲載はありません。公式サイトで案内されている初回体験（麻布十番店）は4,950円（税込）で、体験当日に入会すると体験料は0円になります（2026年12月3日確認）。" },
  { q: "CoCoDakara渋谷店のトレーニング内容を教えてください。", a: "公式サイトに渋谷店の掲載はありません。麻布十番店のトレーニングは1回50分のパーソナルトレーニングです。食事指導（栄養士監修）は料金に含まれず、2週間15,400円（税込）の別料金です（公式の料金ページ・2026年12月3日確認）。" },
  { q: "CoCoDakara渋谷店のアクセスを教えてください。", a: "公式サイトに渋谷店の掲載がないため（2026年12月3日確認）、当サイトでは所在地・アクセスを確認できていません。公式サイトに掲載されている店舗は、麻布十番駅・赤羽橋駅から徒歩4分の麻布十番店のみです。" },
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

const relatedStores = [
  { name: "CoCoDakara 新宿店", href: "/review/cocodakara/shinjuku/" },
  { name: "CoCoDakara 池袋店", href: "/review/cocodakara/ikebukuro/" },
  { name: "CoCoDakara 総合レビュー", href: "/review/cocodakara/" },
];

const affiliateLink = "https://t.felmat.net/fmcl?ak=L10446X.1.C147837Q.Q136169A";

export default function StorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <StoreJsonLd k="cocodakara/shibuya" storeName="CoCoDakara 渋谷店" brandSlug="cocodakara" brandName="CoCoDakara 総合レビュー" pageUrl="https://personal-gym-biyori.com/review/cocodakara/shibuya/" mapsSearchUrl="https://www.google.com/maps/search/CoCoDakara+渋谷店" />
      <Breadcrumb
        items={[
          { name: "口コミ・レビュー", href: "/#ranking" },
          { name: "CoCoDakara", href: "/review/cocodakara/" },
          { name: "渋谷店" },
        ]}
      />
      <ReviewSummary gymName="渋谷店" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          CoCoDakara 渋谷店の口コミ・評判
        </h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月3日</p>
        {/* 2026-12-03: 公式サイトに渋谷店の掲載がないことを注記（削除・noindex変更・301・title変更はしない） */}
        <div className="mb-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-gray-800">
          <p className="font-bold">ご注意：CoCoDakara Body Designの公式サイトに、渋谷店の掲載がありません（2026年12月3日確認）</p>
          <p className="mt-1">当サイトで公式サイトを確認したところ、掲載されている店舗は麻布十番店（東京都港区東麻布）のみで、渋谷店は掲載されていませんでした。このページの情報は以前のものです。ご利用の前に、<a href="https://bodydesign.cocodakara.net/" target="_blank" rel="noopener nofollow" className="underline">公式サイト</a>で店舗をご確認ください。</p>
        </div>

        {/* 基本情報テーブル */}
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
          <a href="https://t.felmat.net/fmcl?ak=L10446X.1.C147837Q.Q136169A" target="_blank" rel="noopener noreferrer nofollow" className="inline-block bg-orange-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-orange-600 transition-colors text-sm">公式サイトで初回体験を確認する</a>
        </div>

        {/* Google Map エリア */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">
            アクセス・地図
          </h2>
          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <p className="text-gray-600 mb-4">
              CoCoDakara 渋谷店の所在地をGoogleマップで確認できます。
            </p>
            <a
              href="https://www.google.com/maps/search/CoCoDakara+渋谷店"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors"
            >
              Googleマップで見る
            </a>
          </div>
        </section>


                
        <StorePrice brandSlug="cocodakara" brandName="CoCoDakara 総合レビュー" />
<StoreGmapBox k="cocodakara/shibuya" storeName="CoCoDakara 渋谷店" brandSlug="cocodakara" brandName="CoCoDakara 総合レビュー" mapsSearchUrl="https://www.google.com/maps/search/CoCoDakara+渋谷店" />
        {/* 口コミ概要 */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">
            店舗の概要
          </h2>
          <p className="text-gray-700 leading-relaxed">
            公式サイトに渋谷店の掲載はありません（2026年12月3日確認）。公式サイトに掲載されている店舗は、東京都港区東麻布の麻布十番店（麻布十番駅・赤羽橋駅から徒歩4分）のみです。
          </p>
        </section>

        {/* FAQ */}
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

        {/* CTA */}
        <section className="mb-10">
          <div className="bg-teal-50 rounded-lg p-6 text-center space-y-4">
            <p className="font-bold text-gray-800">
              CoCoDakaraの詳しい口コミ・料金情報はこちら
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/review/cocodakara/"
                className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors"
              >
                CoCoDakaraの総合レビューを見る
              </Link>
              <a
                href={affiliateLink}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-block border border-teal-600 text-teal-600 px-6 py-3 rounded-lg hover:bg-teal-50 transition-colors"
              >
                CoCoDakara公式サイト
              </a>
            </div>
          </div>
        </section>

        {/* 関連店舗 */}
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
