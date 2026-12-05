import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ReviewSummary from "@/components/ReviewSummary";
import StoreGmapBox from "@/components/StoreGmapBox";
import StorePrice from "@/components/StorePrice";
import StoreJsonLd from "@/components/StoreJsonLd";

export const metadata: Metadata = {
  robots: { index: false, follow: true }, // 品質ゲート: 実データ薄のためnoindex(データ拡充後に解除)
  title: "fis.lady's 新宿店の口コミ・評判",
  description:
    "fis.lady's 新宿店の口コミ・評判をご紹介します。住所・アクセス・営業時間などの基本情報と、利用者の評価の傾向をご説明します。",
};

const basicInfo = [
  { label: "店舗名", value: "fis.lady's 新宿店" },
  { label: "住所", value: "公式サイトの店舗一覧に新宿店は掲載されていません（2026年12月5日確認）。公式に掲載されている店舗は大阪府の天満橋・南森町・江坂・高槻の4店舗です" },
  { label: "営業時間", value: "公式のよくある質問では、基本は10時〜22時（店舗により9時から・23時までの店舗あり）" },
  { label: "電話番号", value: "※公式サイトでご確認ください" },
];

const faqItems = [
  { q: "fis.lady's新宿店の料金はいくらですか？", a: "公式サイトの店舗一覧に新宿店は掲載されていません。公式料金ページでは、月額制（マンツーマン）は月2回18,900円〜、回数券は8回73,600円〜です（税込・2026年12月5日確認）。" },
  { q: "fis.lady's新宿店の営業時間を教えてください。", a: "公式サイトの店舗一覧に新宿店は掲載されていません。公式のよくある質問では、営業時間は基本10時〜22時で、店舗により9時からや23時までのところもあると案内されています。" },
  { q: "fis.lady's新宿店は初心者でも通えますか？", a: "公式サイトの店舗一覧に新宿店は掲載されていません。大阪府内の4店舗は、女性専用・全員女性トレーナーによる完全個室のマンツーマン指導と案内されています。" },
  { q: "fis.lady's新宿店では無料体験はできますか？", a: "公式サイトの店舗一覧に新宿店は掲載されていません。大阪府内の店舗の初回体験は3,000円（税込）で、体験当日に入会すると無料になると案内されています。" },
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
      <StoreJsonLd k="fis-ladys/shinjuku" storeName="fis.lady's 新宿店" brandSlug="fis-ladys" brandName="fis.lady's" pageUrl="https://personal-gym-biyori.com/review/fis-ladys/shinjuku/" mapsSearchUrl="https://www.google.com/maps/search/fis+ladys+新宿店" />
      <Breadcrumb
        items={[
          { name: "口コミ・レビュー", href: "/#ranking" },
          { name: "fis.lady's", href: "/review/fis-ladys/" },
          { name: "新宿店" },
        ]}
      />
      <ReviewSummary gymName="新宿店" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">fis.lady&apos;s 新宿店の口コミ・評判</h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月5日</p>
        {/* 2026-12-05: 公式サイトに新宿店の掲載がないことを注記（削除・noindex変更・301・title変更はしない） */}
        <div className="mb-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-gray-800">
          <p className="font-bold">ご注意：fis.lady&apos;sの公式サイトに新宿店は掲載されていません（2026年12月5日確認）</p>
          <p className="mt-1">当サイトでfis.lady&apos;sの公式サイトの店舗一覧を確認したところ、店舗は大阪府の天満橋店・南森町店・江坂店・高槻店の4店舗で、新宿店はありませんでした。このページの情報は以前のものです。ご利用の前に、<a href="https://fis-ladys.com/shop-list/" target="_blank" rel="noopener nofollow" className="underline">公式サイトの店舗一覧</a>で店舗をご確認ください。</p>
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
          <Link href="/review/fis-ladys/" className="inline-block bg-teal-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-teal-700 transition-colors text-sm">総合レビューを見る</Link>
        </div>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">アクセス・地図</h2>
          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <p className="text-gray-600 mb-4">fis.lady&apos;s 新宿店の所在地をGoogleマップで確認できます。</p>
            <a href="https://www.google.com/maps/search/fis+ladys+新宿店" target="_blank" rel="noopener noreferrer" className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors">Googleマップで見る</a>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">店舗の概要</h2>
          <p className="text-gray-700 leading-relaxed">
            公式サイトの店舗一覧に新宿店は掲載されていません（2026年12月5日確認）。fis.lady&apos;sは大阪府の天満橋・南森町・江坂・高槻の4店舗で展開する女性専用のパーソナルジムで、全員女性トレーナーによる完全個室のマンツーマン指導と案内されています（公式サイト）。
          </p>
        </section>

        
        
        <StorePrice brandSlug="fis-ladys" brandName="fis.lady's" />
<StoreGmapBox k="fis-ladys/shinjuku" storeName="fis.lady's 新宿店" brandSlug="fis-ladys" brandName="fis.lady's" mapsSearchUrl="https://www.google.com/maps/search/fis+ladys+新宿店" />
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
            <p className="font-bold text-gray-800">fis.lady&apos;sの詳しい口コミ・料金情報はこちら</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/review/fis-ladys/" className="inline-block border border-teal-600 text-teal-600 px-6 py-3 rounded-lg hover:bg-teal-50 transition-colors">fis.lady&apos;sの総合レビューを見る</Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
