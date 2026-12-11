import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import ReviewSummary from "@/components/ReviewSummary";
import StoreGmapBox from "@/components/StoreGmapBox";
import StorePrice from "@/components/StorePrice";
import StoreJsonLd from "@/components/StoreJsonLd";

export const metadata: Metadata = {
  title: "STUDIO KOMPAS 渋谷店の口コミ・評判",
  description:
    "STUDIO KOMPAS 渋谷店の口コミ・評判をご紹介します。住所・アクセス・営業時間などの基本情報と、利用者の評価の傾向をご説明します。",
};

const basicInfo = [
  { label: "店舗名", value: "STUDIO KOMPAS 渋谷店" },
  { label: "住所", value: "東京都渋谷区南平台町13-11 南平台WEST 地下102" },
  { label: "アクセス", value: "渋谷駅から徒歩7分" },
  { label: "営業時間", value: "毎日6:00〜23:00（完全個室・予約制）" },
  { label: "電話番号", value: "03-6316-6665（運営会社 Train M株式会社）" },
  { label: "確認日", value: "2026年12月11日（公式の料金ページ・運営会社ページ）" },
];

const faqItems = [
  { q: "STUDIO KOMPAS渋谷店の料金はいくらですか？", a: "通常のセッションは1回60分9,000円（税込）の都度払いで、入会金・月会費はかかりません（公式の料金ページ・2026年12月11日確認）。" },
  { q: "STUDIO KOMPAS渋谷店の営業時間を教えてください。", a: "公式の料金ページでは、営業時間は毎日6:00〜23:00と案内しています。" },
  { q: "STUDIO KOMPAS渋谷店は体験トレーニングを受けられますか？", a: "初回は2回に分けた体験があり、2回目を初回から2週間以内に受ける場合は各4,500円（税込）です。月1回の利用を希望する方は割引の対象外です。" },
  { q: "STUDIO KOMPAS渋谷店のアクセスを教えてください。", a: "所在地は東京都渋谷区南平台町13-11 南平台WEST 地下102で、渋谷駅から徒歩7分です。" },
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
  { name: "リノユー 渋谷店", href: "/review/lino-u/shibuya/" },
  { name: "ELEMENT 渋谷店", href: "/review/element/shibuya/" },
];

export default function StorePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <StoreJsonLd k="studio-kompas/shibuya" storeName="STUDIO KOMPAS 渋谷店" brandSlug="studio-kompas" brandName="STUDIO KOMPAS" pageUrl="https://personal-gym-biyori.com/review/studio-kompas/shibuya/" mapsSearchUrl="https://www.google.com/maps/search/STUDIO+KOMPAS+渋谷店" />
      <Breadcrumb
        items={[
          { name: "口コミ・レビュー", href: "/#ranking" },
          { name: "STUDIO KOMPAS", href: "/review/studio-kompas/" },
          { name: "渋谷店" },
        ]}
      />
      <ReviewSummary gymName="渋谷店" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <h1 className="text-2xl sm:text-3xl font-bold mb-2">STUDIO KOMPAS 渋谷店の口コミ・評判</h1>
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
          <Link href="/review/studio-kompas/" className="inline-block bg-teal-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-teal-700 transition-colors text-sm">総合レビューを見る</Link>
        </div>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">アクセス・地図</h2>
          <div className="bg-gray-100 rounded-lg p-8 text-center">
            <p className="text-gray-600 mb-4">STUDIO KOMPAS 渋谷店の所在地をGoogleマップで確認できます。</p>
            <a href="https://www.google.com/maps/search/STUDIO+KOMPAS+渋谷店" target="_blank" rel="noopener noreferrer" className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors">Googleマップで見る</a>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">店舗の概要</h2>
          <p className="text-gray-700 leading-relaxed">
            STUDIO KOMPAS渋谷店は、渋谷駅から徒歩7分の南平台町にある完全個室・予約制のパーソナルジムです。料金は1回60分9,000円（税込）の都度払いで、入会金・月会費はかかりません。
          </p>
        </section>

        
        
        <StorePrice brandSlug="studio-kompas" brandName="STUDIO KOMPAS" />
<StoreGmapBox k="studio-kompas/shibuya" storeName="STUDIO KOMPAS 渋谷店" brandSlug="studio-kompas" brandName="STUDIO KOMPAS" mapsSearchUrl="https://www.google.com/maps/search/STUDIO+KOMPAS+渋谷店" />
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
            <p className="font-bold text-gray-800">STUDIO KOMPASの詳しい口コミ・料金情報はこちら</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/review/studio-kompas/" className="inline-block bg-teal-600 text-white px-6 py-3 rounded-lg hover:bg-teal-700 transition-colors">STUDIO KOMPASの総合レビューを見る</Link>
            </div>
          </div>
        </section>

        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 pb-2 border-b-2 border-teal-500">渋谷エリアの他のジム</h2>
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
