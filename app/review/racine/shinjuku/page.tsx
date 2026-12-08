import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ReviewSummary from "@/components/ReviewSummary";

export const metadata: Metadata = {
  robots: { index: false, follow: true }, // 品質ゲート: 実データ薄のためnoindex(データ拡充後に解除)
  title: "RACINE 新宿店の口コミ・評判",
  description:
    "RACINE 新宿店の口コミ・評判をご紹介します。住所・アクセス・営業時間などの基本情報と、利用者の評価の傾向をご説明します。",
};

const basicInfo = [
  { label: "店舗名", value: "RACINE 新宿店" },
  { label: "所在地", value: "公式サイトに新宿店は掲載されていません（2026年12月8日確認）。公式サイトに掲載されている店舗は、京都市中京区の1店舗（阪急京都線「烏丸」駅・地下鉄烏丸線「四条」駅22番出口から徒歩約3分）です（2026年12月8日確認）。" },
  { label: "営業時間", value: "京都四条烏丸の店舗は8:00〜22:00・不定休です（公式サイト）" },
];

const faqItems = [
  { q: "RACINE新宿店の料金はいくらですか？", a: "公式サイトに新宿店は掲載されていません（2026年12月8日確認）。公式サイトの料金は、スタンダードプラン8回コース148,500円・20回コース294,250円・32回コース440,000円（入会金を含む通常料金）、月2回通い放題プラン初月39,050円（入会金を含む）などです（2026年12月8日確認）。" },
  { q: "RACINE新宿店の営業時間を教えてください。", a: "公式サイトに新宿店は掲載されていません（2026年12月8日確認）。京都四条烏丸の店舗は8:00〜22:00・不定休です（公式サイト）。" },
  { q: "RACINE新宿店は初心者でも通えますか？", a: "公式サイトに新宿店は掲載されていません（2026年12月8日確認）。公式サイトでは、1回50分・完全個室で、専属トレーナーが個別のトレーニングメニューを作成すると案内しています。" },
  { q: "RACINE新宿店では無料体験はできますか？", a: "公式サイトに新宿店は掲載されていません（2026年12月8日確認）。公式サイトでは、京都四条烏丸の店舗で体験トレーニング（通常5,500円、キャンペーンで0円）と無料カウンセリングを案内しています（2026年12月8日確認）。" },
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
          { name: "RACINE", href: "/review/racine/" },
          { name: "新宿店" },
        ]}
      />
      <ReviewSummary gymName="新宿店" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">RACINE 新宿店の口コミ・評判</h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月8日</p>
        {/* 2026-12-08: 公式サイトに掲載がないことを注記（削除・noindex変更・301・title変更はしない） */}
        <div className="mb-6 rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-gray-800">
          <p className="font-bold">ご注意：RACINEの公式サイトに新宿店は掲載されていません（2026年12月8日確認）</p>
          <p className="mt-1">当サイトでRACINEの公式サイトを確認したところ、新宿店はありませんでした。公式サイトに掲載されている店舗は、京都市中京区の1店舗（阪急京都線「烏丸」駅・地下鉄烏丸線「四条」駅22番出口から徒歩約3分）です（2026年12月8日確認）。このページの情報は以前のものです。ご利用の前に、<a href="https://beautywellness-racine.com/" target="_blank" rel="noopener noreferrer" className="text-teal-700 underline">RACINEの公式サイト</a>で店舗をご確認ください。</p>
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
          <Link href="/review/racine/" className="inline-block bg-teal-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-teal-700 transition-colors text-sm">総合レビューを見る</Link>
        </div>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">アクセス・地図</h2>
          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <p className="text-gray-600 mb-4">RACINE 新宿店の所在地をGoogleマップで確認できます。</p>
            <a href="https://www.google.com/maps/search/RACINE+パーソナルジム+新宿店" target="_blank" rel="noopener noreferrer" className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors">Googleマップで見る</a>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">店舗の概要</h2>
          <p className="text-gray-700 leading-relaxed">
            公式サイトに新宿店は掲載されていません（2026年12月8日確認）。公式サイトに掲載されている店舗は、京都市中京区の1店舗（阪急京都線「烏丸」駅・地下鉄烏丸線「四条」駅22番出口から徒歩約3分）です（2026年12月8日確認）。
          </p>
        </section>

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
            <p className="font-bold text-gray-800">RACINEの詳しい口コミ・料金情報はこちら</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/review/racine/" className="inline-block border border-teal-600 text-teal-600 px-6 py-3 rounded-lg hover:bg-teal-50 transition-colors">RACINEの総合レビューを見る</Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
