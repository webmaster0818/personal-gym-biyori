import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ReviewSummary from "@/components/ReviewSummary";
import StoreGmapBox from "@/components/StoreGmapBox";
import StorePrice from "@/components/StorePrice";
import StoreJsonLd from "@/components/StoreJsonLd";

export const metadata: Metadata = {
  robots: { index: false, follow: true }, // 品質ゲート: 実データ薄のためnoindex(データ拡充後に解除)
  title: "LALA FIT 新宿店の口コミ・評判",
  description:
    "LALA FIT 新宿店の口コミ・評判をご紹介します。住所・アクセス・営業時間などの基本情報と、利用者の評価の傾向をご説明します。",
};

const basicInfo = [
  { label: "店舗名", value: "LALA FIT 新宿店" },
  { label: "住所", value: "公式サイトに新宿店は掲載されていません（2026年12月5日確認）。公式に掲載されているスタジオは自由が丘・学芸大学の2か所です" },
  { label: "営業時間", value: "※公式サイトでご確認ください（定休日：自由が丘は木曜・学芸大学は金曜）" },
  { label: "電話番号", value: "※公式サイトでご確認ください" },
];

const faqItems = [
  { q: "LALA FIT新宿店の料金はいくらですか？", a: "公式サイトに新宿店は掲載されていません。公式サイトのベーシックコースは月2回19,800円・月4回35,200円・月8回61,600円（税込）です（2026年12月5日確認）。" },
  { q: "LALA FIT新宿店の営業時間を教えてください。", a: "公式サイトに新宿店は掲載されていません。自由が丘スタジオは毎週木曜、学芸大学スタジオは毎週金曜が定休日です。" },
  { q: "LALA FIT新宿店は初心者でも通えますか？", a: "公式サイトに新宿店は掲載されていません。公式サイトでは、運動初心者から上級者まで対応すると案内されています。" },
  { q: "LALA FIT新宿店では無料体験はできますか？", a: "公式サイトに新宿店は掲載されていません。自由が丘・学芸大学のスタジオでは、初回限定の体験トレーニングが3,300円（税込）と案内されています。" },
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
      <StoreJsonLd k="lala-fit/shinjuku" storeName="LALA FIT 新宿店" brandSlug="lala-fit" brandName="LALA FIT" pageUrl="https://personal-gym-biyori.com/review/lala-fit/shinjuku/" mapsSearchUrl="https://www.google.com/maps/search/LALA+FIT+新宿店" />
      <Breadcrumb
        items={[
          { name: "口コミ・レビュー", href: "/#ranking" },
          { name: "LALA FIT", href: "/review/lala-fit/" },
          { name: "新宿店" },
        ]}
      />
      <ReviewSummary gymName="新宿店" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">LALA FIT 新宿店の口コミ・評判</h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月5日</p>
        {/* 2026-12-05: 公式サイトに新宿店の掲載がないことを注記（削除・noindex変更・301・title変更はしない） */}
        <div className="mb-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-gray-800">
          <p className="font-bold">ご注意：LALA FITの公式サイトに新宿店は掲載されていません（2026年12月5日確認）</p>
          <p className="mt-1">当サイトでLALA FITの公式サイトを確認したところ、スタジオは自由が丘スタジオ（目黒区自由が丘）と学芸大学スタジオ（目黒区鷹番）の2か所で、新宿店はありませんでした。このページの情報は以前のものです。ご利用の前に、<a href="https://lalaaasha.jp/fit/" target="_blank" rel="noopener nofollow" className="underline">公式サイト</a>でスタジオをご確認ください。</p>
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
          <Link href="/review/lala-fit/" className="inline-block bg-teal-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-teal-700 transition-colors text-sm">総合レビューを見る</Link>
        </div>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">アクセス・地図</h2>
          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <p className="text-gray-600 mb-4">LALA FIT 新宿店の所在地をGoogleマップで確認できます。</p>
            <a href="https://www.google.com/maps/search/LALA+FIT+新宿店" target="_blank" rel="noopener noreferrer" className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors">Googleマップで見る</a>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">店舗の概要</h2>
          <p className="text-gray-700 leading-relaxed">
            公式サイトに新宿店は掲載されていません（2026年12月5日確認）。LALA FITは自由が丘・学芸大学の2スタジオで、パーソナルトレーニングとヨガ・ピラティスを併用できる女性専用のパーソナルトレーニングスタジオです（公式サイトの案内）。
          </p>
        </section>

        
        
        <StorePrice brandSlug="lala-fit" brandName="LALA FIT" />
<StoreGmapBox k="lala-fit/shinjuku" storeName="LALA FIT 新宿店" brandSlug="lala-fit" brandName="LALA FIT" mapsSearchUrl="https://www.google.com/maps/search/LALA+FIT+新宿店" />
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
            <p className="font-bold text-gray-800">LALA FITの詳しい口コミ・料金情報はこちら</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/review/lala-fit/" className="inline-block border border-teal-600 text-teal-600 px-6 py-3 rounded-lg hover:bg-teal-50 transition-colors">LALA FITの総合レビューを見る</Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
