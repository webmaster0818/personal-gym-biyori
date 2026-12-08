import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ReviewSummary from "@/components/ReviewSummary";
import StoreGmapBox from "@/components/StoreGmapBox";
import StorePrice from "@/components/StorePrice";
import StoreJsonLd from "@/components/StoreJsonLd";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  title: "リプレシャス 横浜店の口コミ・評判",
  description:
    "リプレシャス 横浜店の口コミ・評判をご紹介します。住所・アクセス・営業時間などの基本情報と、利用者の評価の傾向をご説明します。",
};

const basicInfo = [
  { label: "店舗名", value: "リプレシャス 横浜店" },
  { label: "所在地", value: "公式サイトに横浜店は掲載されていません（2026年12月8日確認）。公式サイトに掲載されている店舗は、埼玉県の氷川参道本店・大宮西口店・浦和店・川越クレアモール店・熊谷店・春日部店・所沢店、群馬県の前橋店、栃木県の宇都宮店の9店舗です（2026年12月8日確認）。" },
  { label: "営業時間", value: "公式サイトに掲載されている各店舗は9:00〜23:00です（公式の店舗情報）" },
];

const faqItems = [
  { q: "リプレシャス横浜店の料金はいくらですか？", a: "公式サイトに横浜店は掲載されていません（2026年12月8日確認）。公式サイトの料金は、クイックコース（50分×8回・1ヶ月）87,120円、ダイエットコース（50分×16回・2ヶ月）174,240円、ボディメイクコース（50分×24回・3ヶ月）251,240円です（税込・2026年12月8日確認）。" },
  { q: "リプレシャス横浜店の営業時間を教えてください。", a: "公式サイトに横浜店は掲載されていません（2026年12月8日確認）。公式サイトに掲載されている各店舗の営業時間は9:00〜23:00です。" },
  { q: "リプレシャス横浜店は女性専用ですか？", a: "公式サイトに横浜店は掲載されていません（2026年12月8日確認）。公式サイトでは、リプレシャスは女性専用のパーソナルジムで、お子様連れでの来店もできると案内しています。" },
  { q: "リプレシャス横浜店は体験トレーニングを受けられますか？", a: "公式サイトに横浜店は掲載されていません（2026年12月8日確認）。公式サイトでは、無料カウンセリング（約1時間）と、カウンセリング＆体験トレーニング（約2時間・5,000円、当日入会で無料）を案内しています。" },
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
  { name: "リプレシャスの総合レビュー", href: "/review/reprecious/" },
];

export default function StorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <StoreJsonLd k="reprecious/yokohama" storeName="リプレシャス 横浜店" brandSlug="reprecious" brandName="リプレシャス" pageUrl="https://personal-gym-biyori.com/review/reprecious/yokohama/" mapsSearchUrl="https://www.google.com/maps/search/リプレシャス+横浜店" />
      <Breadcrumb
        items={[
          { name: "口コミ・レビュー", href: "/#ranking" },
          { name: "リプレシャス", href: "/review/reprecious/" },
          { name: "横浜店" },
        ]}
      />
      <ReviewSummary gymName="横浜店" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">リプレシャス 横浜店の口コミ・評判</h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月8日</p>
        {/* 2026-12-08: 公式サイトに掲載がないことを注記（削除・noindex変更・301・title変更はしない） */}
        <div className="mb-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-gray-800">
          <p className="font-bold">ご注意：リプレシャスの公式サイトに横浜店は掲載されていません（2026年12月8日確認）</p>
          <p className="mt-1">当サイトでリプレシャスの公式サイトを確認したところ、横浜店はありませんでした。公式サイトに掲載されている店舗は、埼玉県の氷川参道本店・大宮西口店・浦和店・川越クレアモール店・熊谷店・春日部店・所沢店、群馬県の前橋店、栃木県の宇都宮店の9店舗です（2026年12月8日確認）。このページの情報は以前のものです。ご利用の前に、<a href="https://rprecious.com/" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">リプレシャスの公式サイト</a>で店舗をご確認ください。</p>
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
          <Link href="/review/reprecious/" className="inline-block bg-teal-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-teal-700 transition-colors text-sm">総合レビューを見る</Link>
        </div>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">アクセス・地図</h2>
          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <p className="text-gray-600 mb-4">リプレシャス 横浜店の所在地をGoogleマップで確認できます。</p>
            <a href="https://www.google.com/maps/search/リプレシャス+横浜店" target="_blank" rel="noopener noreferrer" className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors">Googleマップで見る</a>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">店舗の概要</h2>
          <p className="text-gray-700 leading-relaxed">
            公式サイトに横浜店は掲載されていません（2026年12月8日確認）。公式サイトに掲載されている店舗は、埼玉県の氷川参道本店・大宮西口店・浦和店・川越クレアモール店・熊谷店・春日部店・所沢店、群馬県の前橋店、栃木県の宇都宮店の9店舗です（2026年12月8日確認）。
          </p>
        </section>

        
        
        <StorePrice brandSlug="reprecious" brandName="リプレシャス" />
<StoreGmapBox k="reprecious/yokohama" storeName="リプレシャス 横浜店" brandSlug="reprecious" brandName="リプレシャス" mapsSearchUrl="https://www.google.com/maps/search/リプレシャス+横浜店" />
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
            <p className="font-bold text-gray-800">リプレシャスの詳しい口コミ・料金情報はこちら</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/review/reprecious/" className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors">リプレシャスの総合レビューを見る</Link>
            </div>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">関連店舗</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {relatedStores.map((store) => (
              <Link key={store.href} href={store.href} className="block bg-gray-50 rounded-lg px-4 py-3 text-sm text-teal-700 hover:bg-teal-50 hover:text-teal-800 transition-colors text-center">{store.name}</Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
