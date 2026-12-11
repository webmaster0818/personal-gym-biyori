import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ReviewSummary from "@/components/ReviewSummary";

export const metadata: Metadata = {
  robots: { index: false, follow: true }, // 品質ゲート: 実データ薄のためnoindex(データ拡充後に解除)
  title: "Bellpha 新宿店の口コミ・評判",
  description:
    "Bellpha 新宿店の口コミ・評判をご紹介します。住所・アクセス・営業時間などの基本情報と、利用者の評価の傾向をご説明します。",
};

const basicInfo = [
  { label: "店舗名", value: "Bellpha 新宿店" },
  { label: "住所", value: "〒162-0063 東京都新宿区市谷薬王寺町78 KY薬王寺ビルB1（公式サイトのスタジオ案内）" },
  { label: "アクセス", value: "都営大江戸線 牛込柳町駅 東南口から徒歩3〜5分" },
  { label: "営業時間", value: "公式サイトに記載なし" },
  { label: "電話番号", value: "03-3267-3266" },
  { label: "確認日", value: "2026年12月11日" },
];

const faqItems = [
  { q: "Bellphaの料金はいくらですか？", a: "公式の料金表はコース料金を公表しておらず、カウンセリングの結果で決まる方式です。掲載されているのは会員登録費30,000円とお試しトレーニング10,000円（税込）です（2026年12月11日確認）。" },
  { q: "スタジオに通って受けられますか？", a: "トータルダイエットプログラムは出張型で、ジムでの受講は相談となっています。" },
  { q: "無料カウンセリングはありますか？", a: "カウンセリング・ご相談は初回無料です。場所は自宅、近くのカフェ、オンライン、BELLPHAの事務所から選べると案内しています。" },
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
          { name: "Bellpha", href: "/review/bellpha/" },
          { name: "新宿店" },
        ]}
      />
      <ReviewSummary gymName="新宿店" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">Bellpha 新宿店の口コミ・評判</h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月11日</p>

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
          <Link href="/review/bellpha/" className="inline-block bg-teal-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-teal-700 transition-colors text-sm">総合レビューを見る</Link>
        </div>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">アクセス・地図</h2>
          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <p className="text-gray-600 mb-4">Bellpha 新宿店の所在地をGoogleマップで確認できます。</p>
            <a href="https://www.google.com/maps/search/Bellpha+新宿店" target="_blank" rel="noopener noreferrer" className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors">Googleマップで見る</a>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">店舗の概要</h2>
          <p className="text-gray-700 leading-relaxed">
            BELLPHA（ベルファ）は、東京都新宿区市谷薬王寺町にスタジオを置く出張・オンライン型のパーソナルトレーニングです。公式サイトでは、牛込柳町駅の東南口から徒歩3〜5分の地下にスタジオがあると案内しています。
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
            <p className="font-bold text-gray-800">Bellphaの詳しい口コミ・料金情報はこちら</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/review/bellpha/" className="inline-block border border-teal-600 text-teal-600 px-6 py-3 rounded-lg hover:bg-teal-50 transition-colors">Bellphaの総合レビューを見る</Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
