import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ReviewSummary from "@/components/ReviewSummary";
import StorePrice from "@/components/StorePrice";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  title: "NINE 新宿店の口コミ・評判",
  description:
    "NINE 新宿店の口コミ・評判をご紹介します。住所・アクセス・営業時間などの基本情報と、利用者の評価の傾向をご説明します。",
};

const basicInfo = [
  { label: "公式の掲載状況", value: "横浜・元町の Personal Gym NINE の公式サイト（2026年12月12日確認）に新宿店の掲載はありません。営業店舗は横浜市中区石川町の1店舗です。なお、「NINE」という名前のジムは別経営のものが複数あります。" },
  { label: "横浜・元町の店舗", value: "神奈川県横浜市中区石川町3-104-1 ライオンズマンション元町 B101（JR石川町駅 元町口から徒歩2分）" },
  { label: "確認先", value: "Personal Gym NINE 公式サイト https://nine-gym.com/（2026年12月12日確認）" },
];

const faqItems = [
  { q: "NINEに新宿店はありますか？", a: "横浜・元町の Personal Gym NINE の公式サイト（2026年12月12日確認）に新宿店の掲載はありません。営業店舗は横浜市中区石川町の1店舗です。なお、「NINE」という名前のジムは別経営のものが複数あります。" },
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
      <Breadcrumb
        items={[
          { name: "口コミ・レビュー", href: "/#ranking" },
          { name: "NINE", href: "/review/nine/" },
          { name: "新宿店" },
        ]}
      />
      <ReviewSummary gymName="新宿店" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">NINE 新宿店の口コミ・評判</h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月12日</p>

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
          <Link href="/review/nine/" className="inline-block bg-teal-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-teal-700 transition-colors text-sm">総合レビューを見る</Link>
        </div>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">店舗の概要</h2>
          <p className="text-gray-700 leading-relaxed">
            横浜・元町の Personal Gym NINE の公式サイト（2026年12月12日確認）に新宿店の掲載はありません。営業店舗は横浜市中区石川町の1店舗です。なお、「NINE」という名前のジムは別経営のものが複数あります。
          </p>
        </section>

        <StorePrice brandSlug="nine" brandName="NINE" />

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
            <p className="font-bold text-gray-800">NINEの詳しい料金情報はこちら</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/review/nine/" className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors">NINEの総合レビューを見る</Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
