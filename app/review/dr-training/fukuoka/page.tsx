import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ReviewSummary from "@/components/ReviewSummary";
import StoreGmapBox from "@/components/StoreGmapBox";
import StorePrice from "@/components/StorePrice";
import StoreJsonLd from "@/components/StoreJsonLd";

export const metadata: Metadata = {
  title: "Dr.トレーニング 福岡天神店の口コミ・評判",
  description:
    "Dr.トレーニング 福岡天神店の口コミ・評判をご紹介します。住所・アクセス・営業時間などの基本情報と、利用者の評価の傾向をご説明します。",
};

/* ---------- 基本情報 ---------- */
const basicInfo = [
  { label: "店舗名", value: "Dr.トレーニング 福岡天神店" },
  { label: "エリア", value: "福岡県福岡市（正確な所在地は公式サイト・Googleマップでご確認ください）" },
  { label: "営業時間（ブランド標準）", value: "9:00〜22:00（店舗により異なります。公式サイトでご確認ください）" },
  { label: "電話番号", value: "※公式サイトでご確認ください" },
];

/* ---------- FAQ ---------- */
const faqItems = [
  { q: "Dr.トレーニング福岡天神店の料金はいくらですか？", a: "公式の店舗ページ（2026年12月16日確認）では、ライフメイクプラン（定額制）が月4回29,700円〜・月8回56,800円〜、ワークアウトプラン（チケット制）が16回113,600円〜・24回163,200円〜・32回211,200円〜です（いずれも税込）。公式の料金ページでは、福岡の店舗のスポットプラン（都度払い）が45分7,700円・60分9,900円・90分14,300円と案内されています。入会金（通常35,600円）と体験トレーニング（通常7,100円）は、「12周年感謝キャンペーン」の適用により0円と表示されています。" },
  { q: "Dr.トレーニング福岡天神店のトレーナーは資格を持っていますか？", a: "はい、Dr.トレーニングのトレーナーは医学的知識を持つ有資格者が在籍しています。科学的根拠に基づいた指導を受けられます。" },
  { q: "Dr.トレーニング福岡天神店はストレッチ指導もありますか？", a: "はい、トレーニングに加えてストレッチ指導も行っています。身体の柔軟性向上やケガの予防にも力を入れています。" },
  { q: "Dr.トレーニング福岡天神店のアクセスを教えてください。", a: "天神駅 徒歩5分の立地です。詳しいアクセスは公式サイトでご確認ください。" },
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
  { name: "Dr.トレーニング 渋谷店", href: "/review/dr-training/shibuya/" },
  { name: "Dr.トレーニング 池袋店", href: "/review/dr-training/ikebukuro/" },
  { name: "Dr.トレーニング 横浜店", href: "/review/dr-training/yokohama/" },
  { name: "Dr.トレーニング 二子玉川店", href: "/review/dr-training/futakotamagawa/" },
];

export default function StorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <StoreJsonLd k="dr-training/fukuoka" storeName="Dr.トレーニング 福岡天神店" brandSlug="dr-training" brandName="Dr.トレーニング" pageUrl="https://personal-gym-biyori.com/review/dr-training/fukuoka/" mapsSearchUrl="https://www.google.com/maps/search/Dr.トレーニング+福岡天神店" />
      <Breadcrumb
        items={[
          { name: "口コミ・レビュー", href: "/#ranking" },
          { name: "Dr.トレーニング", href: "/review/dr-training/" },
          { name: "福岡天神店" },
        ]}
      />
      <ReviewSummary gymName="福岡天神店" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        {/* ---------- H1 ---------- */}
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">
          Dr.トレーニング 福岡天神店の口コミ・評判
        </h1>
        <p className="text-gray-500 text-sm mb-6">最終更新: 2026年12月16日</p>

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
          <Link href="/review/dr-training/" className="inline-block bg-teal-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-teal-700 transition-colors text-sm">総合レビューを見る</Link>
        </div>

        {/* ---------- Google Map エリア ---------- */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">
            アクセス・地図
          </h2>
          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <p className="text-gray-600 mb-4">
              Dr.トレーニング 福岡天神店の所在地をGoogleマップで確認できます。
            </p>
            <a
              href="https://www.google.com/maps/search/Dr.トレーニング+福岡天神店"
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
          <p className="text-gray-700 leading-relaxed">
            Dr.トレーニング福岡天神店は、天神駅から徒歩5分のパーソナルジムです。医学的アプローチを取り入れたトレーニングが特徴で、九州エリアでも本格的なパーソナルトレーニングが受けられます。
          </p>
        </section>

        
        
        <StorePrice brandSlug="dr-training" brandName="Dr.トレーニング" />
<StoreGmapBox k="dr-training/fukuoka" storeName="Dr.トレーニング 福岡天神店" brandSlug="dr-training" brandName="Dr.トレーニング" mapsSearchUrl="https://www.google.com/maps/search/Dr.トレーニング+福岡天神店" />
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
              Dr.トレーニングの詳しい口コミ・料金情報はこちら
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/review/dr-training/"
                className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors"
              >
                Dr.トレーニングの総合レビューを見る
              </Link>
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
