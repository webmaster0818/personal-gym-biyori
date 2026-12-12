import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ReviewSummary from "@/components/ReviewSummary";
import StorePrice from "@/components/StorePrice";

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  title: "LEADING 新宿店の口コミ・評判",
  description:
    "LEADING 新宿店の口コミ・評判をご紹介します。住所・アクセス・営業時間などの基本情報と、利用者の評価の傾向をご説明します。",
};

const basicInfo = [
  { label: "公式の掲載状況", value: "公式の店舗一覧（2026年12月12日確認）に新宿店の掲載はありません。営業店舗は東京都練馬区の大泉学園店・石神井公園店の2店舗です。" },
  { label: "大泉学園店", value: "東京都練馬区東大泉2-7-4（大泉学園駅北口から徒歩9分）" },
  { label: "石神井公園店", value: "東京都練馬区石神井町2-15-8 町田ビル202（石神井公園駅北口から徒歩1〜2分）" },
  { label: "確認先", value: "LEADING 公式サイト https://leading-tbc.com/（2026年12月12日確認）" },
];

const faqItems = [
  { q: "LEADINGに新宿店はありますか？", a: "公式の店舗一覧（2026年12月12日確認）に新宿店の掲載はありません。営業店舗は東京都練馬区の大泉学園店・石神井公園店の2店舗です。" },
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
          { name: "LEADING", href: "/review/leading/" },
          { name: "新宿店" },
        ]}
      />
      <ReviewSummary gymName="新宿店" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">LEADING 新宿店の口コミ・評判</h1>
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
          <Link href="/review/leading/" className="inline-block bg-teal-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-teal-700 transition-colors text-sm">総合レビューを見る</Link>
        </div>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">店舗の概要</h2>
          <p className="text-gray-700 leading-relaxed">
            公式の店舗一覧（2026年12月12日確認）に新宿店の掲載はありません。営業店舗は東京都練馬区の大泉学園店・石神井公園店の2店舗です。
          </p>
        </section>

        <StorePrice brandSlug="leading" brandName="LEADING" />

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
            <p className="font-bold text-gray-800">LEADINGの詳しい料金情報はこちら</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/review/leading/" className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors">LEADINGの総合レビューを見る</Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
